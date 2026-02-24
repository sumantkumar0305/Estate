import { Allotment, House, User } from "../model/index.js";


// Assign House to Faculty (Admin)
export const assignHouse = async (req, res) => {
  try {
    const allotment = await Allotment.create(req.body);

    // Update house status
    await House.update(
      { status: "occupied" },
      { where: { id: req.body.house_id } }
    );

    res.status(201).json(allotment);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};


// Get All Allotments (Admin)
export const getAllAllotments = async (req, res) => {
  try {
    const data = await Allotment.findAll({
      include: [User, House]
    });

    res.json(data);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};


// Get Faculty Allotment
export const getMyAllotment = async (req, res) => {
  try {
    const data = await Allotment.findOne({
      where: { user_id: req.user.id },
      include: [House]
    });

    res.json(data);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};


// Vacate House
export const vacateHouse = async (req, res) => {
  try {
    const allotment = await Allotment.findByPk(req.params.id);

    await allotment.update({
      actual_vacation_date: new Date(),
      status: "vacated"
    });

    await House.update(
      { status: "vacant" },
      { where: { id: allotment.house_id } }
    );

    res.json({ message: "House vacated successfully" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
