
const { DataTypes } = require("sequelize");
const { sequelize } = require("../config/database");

const ModelMovieGenre = sequelize.define(
    "MovieGenre",
    {
        movie_id: {
            type: DataTypes.INTEGER,
            primaryKey: true,
            allowNull: false,
            references: {
                model: "movies",
                key: "movie_id",
            },
        },

        genre_id: {
            type: DataTypes.INTEGER,
            primaryKey: true,
            allowNull: false,
            references: {
                model: "genres",
                key: "genre_id",
            },
        },
    },
    {
        tableName: "movie_genre",
        timestamps: false,
    }
);

module.exports = ModelMovieGenre;
