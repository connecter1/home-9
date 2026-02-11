import { DataTypes } from "sequelize";
import { sequelize } from "../config/database.js";

const Restaurant = sequelize.define(
  "Restaurant",
  {
    id: { type: DataTypes.INTEGER.UNSIGNED, autoIncrement: true, primaryKey: true },

    name: { type: DataTypes.STRING(255), allowNull: false, validate: { len: [3, 255] } },
    description: { type: DataTypes.TEXT, allowNull: true },
    cuisine_type: { type: DataTypes.STRING(100), allowNull: true },

    address: { type: DataTypes.STRING(255), allowNull: false },

    latitude: {
      type: DataTypes.DECIMAL(10, 8),
      allowNull: false,
      validate: { min: -90, max: 90 }
    },
    longitude: {
      type: DataTypes.DECIMAL(11, 8),
      allowNull: false,
      validate: { min: -180, max: 180 }
    },

    rating: {
      type: DataTypes.DECIMAL(2, 1),
      allowNull: false,
      defaultValue: 0,
      validate: { min: 0, max: 5 }
    },

    price_range: {
      type: DataTypes.ENUM("$", "$$", "$$$", "$$$$"),
      allowNull: false,
      defaultValue: "$$"
    },

    phone: { type: DataTypes.STRING(20), allowNull: true },
    is_open: { type: DataTypes.BOOLEAN, allowNull: false, defaultValue: true }
  },
  {
    tableName: "restaurants",
    underscored: true,
    timestamps: true
  }
);

export default Restaurant;