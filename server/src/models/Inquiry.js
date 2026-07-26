import { DataTypes } from "sequelize";
import sequelize from "../config/database.js";

const Inquiry = sequelize.define("Inquiry", {
  status: {
    type: DataTypes.ENUM("New", "In Progress", "Resolved", "Archived"),
    defaultValue: "New",
    allowNull: false,
  },
  type: {
    type: DataTypes.ENUM("Contact", "Quote Request"),
    allowNull: false,
  },
  name: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  email: {
    type: DataTypes.STRING,
    allowNull: false,
    validate: { isEmail: true },
  },
  phone: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  location: {
    type: DataTypes.STRING,
    allowNull: true,
  },
  project_type: {
    type: DataTypes.STRING,
    allowNull: true,
  },
  budget: {
    type: DataTypes.STRING,
    allowNull: true,
  },
  message: {
    type: DataTypes.TEXT,
    allowNull: false,
  },
  has_photo: {
    type: DataTypes.BOOLEAN,
    defaultValue: false,
  },
  notes: {
    type: DataTypes.TEXT,
    allowNull: true,
  },
});

export default Inquiry;
