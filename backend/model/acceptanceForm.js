import { DataTypes } from "sequelize";
import sequelize from "../database.js";

const AcceptanceForm = sequelize.define("AcceptanceForm", {
  id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },

  accepted: DataTypes.BOOLEAN,
  remarks: DataTypes.TEXT,
  signature_path: DataTypes.STRING,
  submitted_date: DataTypes.DATE,

}, {
  tableName: "acceptance_forms",
  timestamps: false,
});

export default AcceptanceForm;
