import { DataTypes } from "sequelize";
import sequelize from "../database.js";

const Role = sequelize.define("Role", {
  id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
  role_name: DataTypes.STRING,
}, {
  tableName: "roles",
  timestamps: false,
});

export default Role;