const express = require("express");
const router = express.Router();
const genreController = require("../controllers/genreController");

router.get("/",genreController.TampilGenre);
router.get("/:id",genreController.TampilGenreById);
router.post("/",genreController.TambahGenre);
router.put("/:id",genreController.UbahGenre);
router.delete("/:id",genreController.HapusGenre);

module.exports = router 