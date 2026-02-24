import { DataTypes } from "sequelize";
import sequelize from "../database.js";

const Complaint = sequelize.define("Complaint", {
  id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },

  title: DataTypes.STRING,
  priority: {
    type: DataTypes.ENUM("low", "medium", "high"),
    defaultValue: "medium",
  },
  description: DataTypes.TEXT,
  status: { type: DataTypes.STRING, defaultValue: "pending" },

}, {
  tableName: "complaints",
  timestamps: true,
  createdAt: "created_at",
  updatedAt: false,
});

export default Complaint;
