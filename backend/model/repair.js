import { DataTypes } from "sequelize";
import sequelize from "../database.js";

const Repair = sequelize.define("Repair", {
  id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },

  sent_to_engineering_date: DataTypes.DATE,
  repair_completed_date: DataTypes.DATE,

  certificate_received: DataTypes.BOOLEAN,
  status: DataTypes.STRING,

}, {
  tableName: "repairs",
  timestamps: false,
});

export default Repair;
