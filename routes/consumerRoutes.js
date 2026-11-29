import express from "express";
import { authMiddleware } from "../middlewares/authMiddleware.js";
import { getHospitalConsumption } from "../controllers/consumerController.js";

const router = express.Router();

//routes
router.post("/hospital", authMiddleware, getHospitalConsumption);

export default router;