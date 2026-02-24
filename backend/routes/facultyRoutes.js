import express from "express";
import authMiddleware from "../middleware/authMiddleware.js";
import {
  getMyProfile,
  updateProfile
} from "../controller/facultyController.js";

const router = express.Router(); 

router.get("/me", authMiddleware, getMyProfile);
router.put("/update", authMiddleware, updateProfile);

export default router;
