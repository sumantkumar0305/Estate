import { DataTypes } from "sequelize";
import sequelize from "../database.js";

const HouseTransfer = sequelize.define("HouseTransfer", {
  id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },

  transfer_date: DataTypes.DATE,
  old_house_surrendered: DataTypes.BOOLEAN,

}, {
  tableName: "house_transfers",
  timestamps: false,
});

export default HouseTransfer;
