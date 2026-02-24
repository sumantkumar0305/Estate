import User from "../model/user.js";
import Complaint from "../model/complaint.js";
import House from "../model/House.js";

export const getAdminStats = async (req, res) => {
  try {
    const totalUsers = await User.count();

    const totalComplaints = await Complaint.count();

    const pendingComplaints = await Complaint.count({
      where: { status: "pending" },
    });

    const resolvedComplaints = await Complaint.count({
      where: { status: "resolved" },
    });

    const availableHouses = await House.count({
      where: { status: "vacant" },
    });

    const recentComplaints = await Complaint.findAll({
      limit: 5,
      order: [["created_at", "DESC"]],
    });

    res.json({
      totalUsers,
      totalComplaints,
      pendingComplaints,
      resolvedComplaints,
      availableHouses,
      recentComplaints,
    });
  } catch (error) {
    res.status(500).json({
      message: "Failed to fetch admin stats",
      error: error.message,
    });
  }
};
