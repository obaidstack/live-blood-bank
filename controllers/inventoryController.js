import Inventory from "../models/inventoryModel.js";
import User from "../models/userModel.js";
import mongoose from 'mongoose';

export const addInventory = async (req, res) => {
    try {
        const { email } = req.body;

        //validate data
        const user = await User.findOne({ email });
        if (!user) {
            throw new Error('User not found.');
        }
        // if(inventoryType === 'in' && user.role !== 'donar') {
        //     throw new Error('You must be a donar user.');
        // }
        // if (inventoryType === 'out' && user.role !== 'hospital') {
        //     throw new Error('Not a hospital.');
        // }

        if (req.body.inventoryType == 'out') {
            const reqBloodGrp = req.body.bloodGroup;
            const reqQuantity = req.body.quantity;
            const organisation = new mongoose.Types.ObjectId(req.body.userId);

            //calcualte blood quantity -> IN
            const inQty = await Inventory.aggregate([
                {
                    $match: {
                        organisation,
                        inventoryType: 'in',
                        bloodGroup: reqBloodGrp
                    }
                },
                {
                    $group: {
                        _id: '$bloodGroup',
                        total: {
                            $sum: '$quantity'
                        }
                    }
                }
            ]);
            const totalIn = inQty[0]?.total || 0;
            //calcualte blood quantity -> OUT
            const outQty = await Inventory.aggregate([
                {
                    $match: {
                        organisation,
                        inventoryType: 'out',
                        bloodGroup: reqBloodGrp
                    }
                },
                {
                    $group: {
                        _id: '$bloodGroup',
                        total: {
                            $sum: '$quantity'
                        }
                    }
                }
            ]);
            const totalOut = outQty[0]?.total || 0;

            const availableBloodGroup = totalIn - totalOut;
            if (availableBloodGroup < reqQuantity) {
                return res.status(500).send({
                    success: false,
                    message: `Only ${availableBloodGroup} ML of ${reqBloodGrp.toUpperCase()} is available.`
                });
            }
            req.body.hospital = user?._id;

        } else {
            req.body.donar = user?._id;
        }

        const inventory = new Inventory(req.body);
        await inventory.save();
        return res.status(201).send({
            success: true,
            message: 'Inventory created successfully.',
            inventory,
        });
    } catch (error) {
        console.log(error);
        return res.status(500).send({
            success: false,
            message: 'Error in creating inventory.',
            error,
        });
    }
};

export const getInventory = async (req, res) => {
    try {
        const inventory = await Inventory.find({
            organisation: req.body.userId
        }).populate('donar').populate('hospital').sort({ createdAt: -1 });
        return res.status(200).send({
            success: true,
            message: 'Records fetched successfully.',
            inventory,
        });

    } catch (error) {
        console.log(error);
        return res.status(500).send({
            success: false,
            message: 'Error in getting inventory API.',
            error,
        });
    }
};

export const getDonars = async (req, res) => {
    try {
        const organisation = req.body.userId;
        const donorId = await Inventory.distinct(
            "donar",
            {
                organisation,
            }
        );
        const donars = await User.find({
            _id: {
                $in: donorId
            }
        });
        return res.status(200).send({
            success: true,
            message: 'Donar records fetched successfully.',
            donars
        });
    } catch (error) {
        console.log(error);
        return res.status(500).send({
            success: false,
            message: 'Error in donar records.',
            error
        });
    }
}

export const getHospitals = async (req, res) => {
    try {
        const organisation = req.body.userId;
        const hospitalId = await Inventory.distinct(
            "hospital",
            {
                organisation,
            }
        );
        const hospitals = await User.find({
            _id: {
                $in: hospitalId
            }
        });
        return res.status(200).send({
            success: true,
            message: 'Hospital records fetched successfully.',
            hospitals
        });
    } catch (error) {
        console.log(error);
        return res.status(500).send({
            success: false,
            message: 'Error in getting hospital records.',
            error
        });
    }
};

export const getOrganisations = async (req, res) => {
    try {
        const donar = req.body.userId;
        const orgId = await Inventory.distinct(
            "organisation",
            {
                donar,
            }
        );
        const organisations = await User.find({
            _id: {
                $in: orgId
            }
        });
        return res.status(200).send({
            success: true,
            message: 'Organisation records fetched successfully.',
            organisations
        });
    } catch (error) {
        console.log(error);
        return res.status(500).send({
            success: false,
            message: 'Error in getting organisation records.',
            error
        });
    }
}

export const getHospitalOrganisations = async (req, res) => {
    try {
        const hospital = req.body.userId;
        const orgId = await Inventory.distinct(
            "organisation",
            {
                hospital,
            }
        );
        const organisations = await User.find({
            _id: {
                $in: orgId
            }
        });
        return res.status(200).send({
            success: true,
            message: 'Hospital Organisations records fetched successfully.',
            organisations
        });
    } catch (error) {
        console.log(error);
        return res.status(500).send({
            success: false,
            message: 'Error in getting hospital organisations records.',
            error
        });
    }
}