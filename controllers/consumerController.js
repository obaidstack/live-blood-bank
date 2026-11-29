import Inventory from "../models/inventoryModel.js";
// import User from "../models/userModel.js";
// import mongoose from 'mongoose';

export const getHospitalConsumption = async (req, res) => {
  try {
    const hospConsumption = await Inventory
      .find(req.body.filters)
      .populate('donar')
      .populate('hospital')
      .populate('organisation')
      .sort({ createdAt: -1 });
    return res.status(200).send({
      success: true,
      message: "Hospital's consumer records fetched successfully.",
      hospConsumption,
    });

  } catch (error) {
    console.log(error);
    return res.status(500).send({
      success: false,
      message: 'Error in getting hospital consumption API.',
      error,
    });
  }
};