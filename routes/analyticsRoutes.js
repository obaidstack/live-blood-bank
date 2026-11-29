import express from "express";
import { authMiddleware } from "../middlewares/authMiddleware.js";
import { bloodGroupDet, recentInventory } from "../controllers/analyticsController.js";

const router = express.Router();

//routes
router.get("/blood-groups/details", authMiddleware, bloodGroupDet);
router.get("/inventory/recent", authMiddleware, recentInventory);


export default router;

