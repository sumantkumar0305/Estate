import express from "express";
import {
  createComplaint,
  getUserComplaints,
  getAllComplaints,
  updateComplaintStatus,
  getComplaintById,
} from "../controller/complaintController.js";

import authMiddleware from "../middleware/authMiddleware.js";
import { isAdmin } from "../middleware/roleMiddleware.js";

const router = express.Router();

// This will now be: POST /api/complaints/
router.post("/", authMiddleware, createComplaint);

// This will now be: GET /api/complaints/user/:id
router.get("/user/:id", authMiddleware, getUserComplaints);

// This will now be: GET /api/complaints/:id (owner or admin)
router.get("/:id", authMiddleware, getComplaintById);

// This will now be: GET /api/complaints/
router.get("/", authMiddleware, isAdmin, getAllComplaints);

// This will now be: PUT /api/complaints/:id/status
router.put("/:id/status", authMiddleware, isAdmin, updateComplaintStatus);

export default router;