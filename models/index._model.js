
'use strict';

const Sequelize = require("sequelize");
const { sequelize } = require("../config/database");

const ModelMovie = require("./movie_model");
const ModelGenre = require("./genre_model");
const ModelUser = require("./user_model");
const ModelReview = require("./review_model");
const ModelMovieGenre = require("./movie_genre_model");

ModelMovie.belongsToMany(ModelGenre, {
    through: ModelMovieGenre,
    foreignKey: "movie_id",
    otherKey: "genre_id",
    as: "genres",
});

ModelGenre.belongsToMany(ModelMovie, {
    through: ModelMovieGenre,
    foreignKey: "genre_id",
    otherKey: "movie_id",
    as: "movies",
});

ModelMovie.hasMany(ModelReview, {
    foreignKey: "movie_id",
    as: "reviews",
});

ModelReview.belongsTo(ModelMovie, {
    foreignKey: "movie_id",
    as: "movie",
});

ModelUser.hasMany(ModelReview, {
    foreignKey: "user_id",
    as: "reviews",
});

ModelReview.belongsTo(ModelUser, {
    foreignKey: "user_id",
    as: "user",
});

const db = {
    ModelMovie,
    ModelGenre,
    ModelUser,
    ModelReview,
    ModelMovieGenre,
    sequelize,
    Sequelize,
};

module.exports = db;
