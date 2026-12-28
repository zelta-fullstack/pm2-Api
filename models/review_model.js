const { DataTypes } = require("sequelize");
const { sequelize } = require("../config/database");

const ModelReview = sequelize.define(
    "Review",
    {
        viw_id: {
            type: DataTypes.INTEGER,
            primaryKey: true,
            autoIncrement: true,
            allowNull: false,
        },
        movie_id: {
            type: DataTypes.INTEGER,
            allowNull: false,
        },
        rating: {
            type: DataTypes.DECIMAL(2, 1),
            allowNull: false,
        },
        comment: {
            type: DataTypes.TEXT,
            allowNull: true,
        },
        created_at: {
            type: DataTypes.DATE,
            allowNull: true,
        },
        user_id: {
            type: DataTypes.BIGINT,
            allowNull: true,
        },
    },
    {
        tableName: "reviews",
        timestamps: false,
    }
);

module.exports = ModelReview;