import express from "express";
import { authMiddleware } from "../middlewares/authMiddleware.js";
import { addInventory, getDonars, getHospitalOrganisations, getHospitals, getInventory, getOrganisations } from "../controllers/inventoryController.js";

const router = express.Router();

//routes
router.post("/create", authMiddleware, addInventory);
router.get("/", authMiddleware, getInventory);
router.get("/donars", authMiddleware, getDonars);
router.get("/hospitals", authMiddleware, getHospitals);
router.get("/organisations", authMiddleware, getOrganisations);
router.get("/hospital-organisations", authMiddleware, getHospitalOrganisations);

export default router;