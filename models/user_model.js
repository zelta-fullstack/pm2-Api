const { sequelize } = require("../config/database");
const { DataTypes, STRING } = require("sequelize");

const ModelUser = sequelize.define(
  "User",
  {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
      allowNull: false,
    },
    username: DataTypes.STRING,
    email: DataTypes.STRING,
    password: DataTypes.STRING,
    created_at: {
      type: DataTypes.DATEONLY,
      allowNull: false,
    },
  },
  {
    tableName: "users",
    timestamps: false,
  },
);

module.exports =  ModelUser ;
