import { DataTypes } from "sequelize";
import sequelize from "../database.js";

const SuretyBond = sequelize.define("SuretyBond", {
  id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },

  surety_name: DataTypes.STRING,
  surety_designation: DataTypes.STRING,
  surety_department: DataTypes.STRING,

  witness1_name: DataTypes.STRING,
  witness2_name: DataTypes.STRING,

  created_date: DataTypes.DATE,

}, {
  tableName: "surety_bonds",
  timestamps: false,
});

export default SuretyBond;
