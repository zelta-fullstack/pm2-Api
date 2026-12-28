const { DataTypes } = require("sequelize");
const {sequelize} = require("../config/database");

const ModelGenre = sequelize.define(
    "genre",{
        genre_id: {
            type: DataTypes.INTEGER,
            primaryKey: true,
            autoIncrement: true,
            allowNull: false,
        },
        genre_name: {
            type: DataTypes.STRING(50),
            allowNull: false,
            unique: true,
        
        },
        descrition_genre: {
            type: DataTypes.TEXT,
            allowNull: true
        },

    },
    {tableName: "genres",
        timestamps: false,
    }
);

module.exports = ModelGenre