import express from "express";
import {
  createHouse,
  getAllHouses,
  getHouseById,
  updateHouse,
  deleteHouse
} from "../controller/houseController.js";

import protect from "../middleware/authMiddleware.js";
import { isAdmin } from "../middleware/roleMiddleware.js";

const router = express.Router();


router.post("/", protect, isAdmin, createHouse);
router.get("/", protect, getAllHouses);
router.get("/:id", protect, getHouseById);
router.put("/:id", protect, isAdmin, updateHouse);
router.delete("/:id", protect, isAdmin, deleteHouse);


export default router;
