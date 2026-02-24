import express from "express";
import {
  assignHouse,
  getAllAllotments,
  getMyAllotment,
  vacateHouse
} from "../controller/allotmentController.js";

import protect from "../middleware/authMiddleware.js";
import { isAdmin } from "../middleware/roleMiddleware.js";

const router = express.Router();


router.post("/", protect, isAdmin, assignHouse);
router.get("/", protect, isAdmin, getAllAllotments);
router.get("/my", protect, getMyAllotment);
router.put("/vacate/:id", protect, isAdmin, vacateHouse);


export default router;
