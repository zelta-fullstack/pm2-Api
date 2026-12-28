
const { sequelize } = require("../config/database");
const { DataTypes } = require("sequelize");

const ModelMovie = sequelize.define(
  "Movie",
  {
    movie_id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
      allowNull: false,
    },

    title: {
      type: DataTypes.STRING(150),
      allowNull: false,
    },

    synopsis: {
      type: DataTypes.TEXT,
      allowNull: true,
    },

    release_date: {
      type: DataTypes.DATEONLY,
      allowNull: false,
    },

    duration: {
      type: DataTypes.SMALLINT.UNSIGNED,
      allowNull: false,
    },
  },
  {
    tableName: "movies",
    timestamps: false,
  }
);

module.exports = ModelMovie;
