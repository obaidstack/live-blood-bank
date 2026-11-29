import Inventory from "../models/inventoryModel.js";
// import User from "../models/userModel.js";
// import mongoose from 'mongoose';

export const getDonations = async (req, res) => {
  try {
    const donations = await Inventory
      .find(req.body.filters)
      .populate('donar')
      .populate('hospital')
      .populate('organisation')
      .sort({ createdAt: -1 });
    return res.status(200).send({
      success: true,
      message: "Blood donations fetched successfully.",
      donations,
    });

  } catch (error) {
    console.log(error);
    return res.status(500).send({
      success: false,
      message: 'Error in getting blood donations API.',
      error,
    });
  }
};