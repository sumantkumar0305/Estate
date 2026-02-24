import { DataTypes } from "sequelize";
import sequelize from "../database.js";

const House = sequelize.define("House", {
  id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },

  house_no: DataTypes.STRING,
  type: DataTypes.STRING,
  location: DataTypes.STRING,
  category: DataTypes.STRING,
  status: { type: DataTypes.STRING, defaultValue: "vacant" },

}, {
  tableName: "houses",
  timestamps: true,
  createdAt: "created_at",
  updatedAt: "updated_at",
});

export default House;
