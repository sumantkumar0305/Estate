import { ResidenceRequest } from "../model/index.js";

export const createResidenceRequest = async (req, res) => {
  try {
    if (req.user.role !== "faculty") {
      return res.status(403).json({ message: "Faculty only" });
    }

    const { house_type, family_size, preference_notes } = req.body;

    if (!house_type) {
      return res.status(400).json({ message: "house_type is required" });
    }

    const created = await ResidenceRequest.create({
      user_id: req.user.id,
      house_type,
      family_size: family_size ? Number(family_size) : null,
      preference_notes,
      status: "submitted",
    });

    res.status(201).json({
      message: "Residence request submitted",
      request: created,
    });
  } catch (error) {
    res.status(500).json({
      message: "Failed to create residence request",
      error: error.message,
    });
  }
};

