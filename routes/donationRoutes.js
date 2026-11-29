import express from "express";
import { authMiddleware } from "../middlewares/authMiddleware.js";
import { getDonations } from "../controllers/donationController.js";

const router = express.Router();

//routes
router.post("/get", authMiddleware, getDonations);

export default router;