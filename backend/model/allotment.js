import { DataTypes } from "sequelize";
import sequelize from "../database.js";

const Allotment = sequelize.define("Allotment", {
  id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },

  allotment_letter_no: DataTypes.STRING,
  allotment_date: DataTypes.DATE,
  possession_date: DataTypes.DATE,

  expected_vacation_date: DataTypes.DATE,
  actual_vacation_date: DataTypes.DATE,

  status: DataTypes.STRING,
  security_deposit: DataTypes.DECIMAL(10, 2),

  priority_list_period: DataTypes.STRING,

}, {
  tableName: "allotments",
  timestamps: true,
  createdAt: "created_at",
  updatedAt: "updated_at",
});

export default Allotment;
