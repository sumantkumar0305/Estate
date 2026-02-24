import { DataTypes } from "sequelize";
import sequelize from "../database.js";

const Undertaking = sequelize.define("Undertaking", {
  id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },

  type: DataTypes.STRING,
  details: DataTypes.TEXT,
  submitted_date: DataTypes.DATE,

}, {
  tableName: "undertakings",
  timestamps: false,
});

export default Undertaking;
