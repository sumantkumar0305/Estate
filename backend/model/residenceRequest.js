import { DataTypes } from "sequelize";
import sequelize from "../database.js";

const ResidenceRequest = sequelize.define(
  "ResidenceRequest",
  {
    id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },

    user_id: {
      type: DataTypes.INTEGER,
      allowNull: false,
    },

    house_type: {
      type: DataTypes.STRING,
      allowNull: false,
    },

    family_size: {
      type: DataTypes.INTEGER,
      allowNull: true,
    },

    preference_notes: {
      type: DataTypes.TEXT,
      allowNull: true,
    },

    status: {
      type: DataTypes.STRING,
      defaultValue: "submitted",
    },
  },
  {
    tableName: "residence_requests",
    timestamps: true,
    createdAt: "created_at",
    updatedAt: false,
  }
);

export default ResidenceRequest;

