import Complaint from "../model/complaint.js";
import User from "../model/user.js";


// CREATE COMPLAINT
export const createComplaint = async (req, res) => {
  try {
    const { title, description, priority } = req.body;

    if (!title || !description) {
      return res.status(400).json({
        message: "Title and description required",
      });
    }

    const complaint = await Complaint.create({
      title,
      description,
      priority,
      user_id: req.user.id,
    });

    res.status(201).json({
      message: "Complaint created successfully",
      complaint,
    });
  } catch (error) {
    res.status(500).json({
      message: "Failed to create complaint",
      error: error.message,
    });
  }
};


// GET USER COMPLAINTS
export const getUserComplaints = async (req, res) => {
  try {
    const { id } = req.params;

    // Only admins can fetch another user's complaints
    if (req.user.role !== "admin" && String(req.user.id) !== String(id)) {
      return res.status(403).json({
        message: "Access denied",
      });
    }

    const complaints = await Complaint.findAll({
      where: { user_id: id },
      order: [["created_at", "DESC"]],
    });

    res.json(complaints);
  } catch (error) {
    res.status(500).json({
      message: "Failed to fetch complaints",
    });
  }
};

// GET SINGLE COMPLAINT (owner or admin)
export const getComplaintById = async (req, res) => {
  try {
    const complaint = await Complaint.findByPk(req.params.id);

    if (!complaint) {
      return res.status(404).json({ message: "Complaint not found" });
    }

    if (
      req.user.role !== "admin" &&
      String(complaint.user_id) !== String(req.user.id)
    ) {
      return res.status(403).json({ message: "Access denied" });
    }

    res.json(complaint);
  } catch (error) {
    res.status(500).json({
      message: "Failed to fetch complaint",
      error: error.message,
    });
  }
};


// GET ALL COMPLAINTS (ADMIN)
export const getAllComplaints = async (req, res) => {
  try {
    const complaints = await Complaint.findAll({
      include: [
        {
          model: User,
          attributes: ["id", "email", "role"],
        },
      ],
      order: [["created_at", "DESC"]],
    });

    res.json(complaints);
  } catch (error) {
    res.status(500).json({
      message: "Failed to fetch all complaints",
    });
  }
};


// UPDATE STATUS (ADMIN)
export const updateComplaintStatus = async (req, res) => {
  try {
    const { id } = req.params;
    const { status } = req.body;

    const complaint = await Complaint.findByPk(id);

    if (!complaint) {
      return res.status(404).json({
        message: "Complaint not found",
      });
    }

    complaint.status = status;
    await complaint.save();

    res.json({
      message: "Status updated",
      complaint,
    });
  } catch (error) {
    res.status(500).json({
      message: "Failed to update status",
    });
  }
};
