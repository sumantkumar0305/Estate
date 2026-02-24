import { Faculty } from "../model/index.js";


// Get logged in faculty
export const getMyProfile = async (req, res) => {
  try {

    const faculty = await Faculty.findOne({
      where: { user_id: req.user.id }
    });

    res.json(faculty);

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};


// Update profile
export const updateProfile = async (req, res) => {
  try {

    const { name, phone, address } = req.body;

    const faculty = await Faculty.findOne({
      where: { user_id: req.user.id }
    });

    if (!faculty) {
      return res.status(404).json({ message: "Faculty not found" });
    }

    faculty.name = name || faculty.name;
    faculty.phone = phone || faculty.phone;
    faculty.address = address || faculty.address;

    await faculty.save();

    res.json({
      message: "Profile Updated",
      faculty
    });

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};