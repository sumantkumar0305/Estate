import { DataTypes } from "sequelize";
import sequelize from "../database.js";

const Notice = sequelize.define("Notice", {
  id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },

  notice_type: DataTypes.STRING,
  reference_no: DataTypes.STRING,

  issue_date: DataTypes.DATE,
  response_due_date: DataTypes.DATE,

  market_rent_amount: DataTypes.DECIMAL(10, 2),
  status: DataTypes.STRING,

  remarks: DataTypes.TEXT,

}, {
  tableName: "notices",
  timestamps: false,
});

export default Notice;
