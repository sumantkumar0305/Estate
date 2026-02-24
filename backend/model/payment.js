import { DataTypes } from "sequelize";
import sequelize from "../database.js";

const Payment = sequelize.define("Payment", {
  id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },

  amount: DataTypes.DECIMAL(10, 2),
  payment_type: DataTypes.STRING,

  month_year: DataTypes.STRING,
  payment_date: DataTypes.DATE,

  status: DataTypes.STRING,

}, {
  tableName: "payments",
  timestamps: false,
});

export default Payment;
