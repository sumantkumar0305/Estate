import express from "express";
import protect from "../middleware/authMiddleware.js";
import { createResidenceRequest } from "../controller/residenceRequestController.js";

const router = express.Router();

// POST /api/residence-requests
router.post("/", protect, createResidenceRequest);

export default router;

