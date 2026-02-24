import express from "express";
import { getAdminStats } from "../controller/adminController.js";
import authMiddleware from "../middleware/authMiddleware.js";
import { isAdmin } from "../middleware/roleMiddleware.js";

const router = express.Router();

router.get("/stats", authMiddleware, isAdmin, getAdminStats);

export default router;