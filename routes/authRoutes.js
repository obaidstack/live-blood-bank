import express from "express";
import { getCurrentUser, login, register } from "../controllers/authController.js";
import { authMiddleware } from "../middlewares/authMiddleware.js";

const router = express.Router();

//routes
router.post("/register", register);
router.post("/login", login);
router.get("/current-user", authMiddleware, getCurrentUser);

export default router;

