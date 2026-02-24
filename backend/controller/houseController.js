import { House } from "../model/index.js";


// Create House (Admin)
export const createHouse = async (req, res) => {
  try {
    const house = await House.create(req.body);
    res.status(201).json(house);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};


// Get All Houses
export const getAllHouses = async (req, res) => {
  try {
    const houses = await House.findAll();
    res.json(houses);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};


// Get Single House
export const getHouseById = async (req, res) => {
  try {
    const house = await House.findByPk(req.params.id);
    res.json(house);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};


// Update House
export const updateHouse = async (req, res) => {
  try {
    await House.update(req.body, {
      where: { id: req.params.id }
    });

    res.json({ message: "House updated successfully" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};


// Delete House
export const deleteHouse = async (req, res) => {
  try {
    await House.destroy({
      where: { id: req.params.id }
    });

    res.json({ message: "House deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
