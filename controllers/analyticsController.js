import Inventory from "../models/inventoryModel.js";
import mongoose from "mongoose";

export const bloodGroupDet = async (req, res) => {
  try {
    const groups = ['O+', 'O-', 'AB+', 'AB-', 'A+', 'A-', 'B+', 'B-'];
    const dataAllGroups = [];
    const organisation = new mongoose.Types.ObjectId(req.body.userId);
    await Promise.all(groups.map(
      async (group) => {
        const totalIns = await Inventory.aggregate([
          {
            $match: {
              bloodGroup: group,
              inventoryType: 'in',
              organisation
            },
          },
          {
            $group: {
              _id: null,
              total: { $sum: '$quantity' }
            },
          },
        ]);
        const totalOuts = await Inventory.aggregate([
          {
            $match: {
              bloodGroup: group,
              inventoryType: 'out',
              organisation
            },
          },
          {
            $group: {
              _id: null,
              total: { $sum: '$quantity' }
            },
          },
        ]);
        const availableBlood = (totalIns[0]?.total || 0) - (totalOuts[0]?.total || 0);
        dataAllGroups.push({
          group,
          totalIns: totalIns[0]?.total || 0,
          totalOuts: totalOuts[0]?.total || 0,
          availableBlood
        });
      })
    );
    return res.status(200).send({
      success: true,
      message: 'Blood groups data fetched successfully.',
      dataAllGroups
    });
  } catch (error) {
    console.log(error);
    return res.status(500).send({
      success: false,
      message: 'Error in blood group API.',
      error
    });
  }
};

export const recentInventory = async (req, res) => {
  try {
    const inventories = await Inventory.find({
      organisation: req.body.userId,
    }).limit(3).sort({ createdAt: -1 });
    return res.status(200).send({
      success: true,
      message: 'Recent inventories fetched successfully.',
      inventories,
    });
  } catch (error) {
    console.log(error);
    return res.status(500).send({
      success: false,
      message: 'Error in Recent Inventories API.',
      error
    });
  }
};