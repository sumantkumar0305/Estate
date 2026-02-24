import { DataTypes } from "sequelize";
import sequelize from "../database.js";

const AuditLog = sequelize.define("AuditLog", {
  id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },

  action: DataTypes.STRING,
  table_name: DataTypes.STRING,
  record_id: DataTypes.INTEGER,

  timestamp: DataTypes.DATE,

}, {
  tableName: "audit_logs",
  timestamps: false,
});

export default AuditLog;
