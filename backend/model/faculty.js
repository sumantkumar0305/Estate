import { DataTypes } from "sequelize";
import sequelize from "../database.js";

const Faculty = sequelize.define(
  "Faculty",
  {
    id: {
      type: DataTypes.INTEGER,
      autoIncrement: true,
      primaryKey: true,
    },

    user_id: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: {
        model: 'users', // matches the table name
        key: 'id'
      }
    },

    name: {
      type: DataTypes.STRING,
      allowNull: false,
    },

    email: {
      type: DataTypes.STRING,
      allowNull: false,
      unique: true,
    },

    houseComplain: {
      type: DataTypes.TEXT,
    },

    complainStatus: {
      type: DataTypes.STRING,
      defaultValue: "pending",
    },

    houseForm: {
      type: DataTypes.TEXT,
    },

    formStatus: {
      type: DataTypes.STRING,
      defaultValue: "pending",
    },
  },
  {
    timestamps: true,
  }
);

export default Faculty;