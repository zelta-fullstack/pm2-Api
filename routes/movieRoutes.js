const express = require("express");
const router = express.Router();
const movieController = require("../controllers/movieController");

router.get("/", movieController.TampilMovie);
router.get("/with-genres", movieController.TampilMovieDenganGenre);
router.get("/with-review", movieController.TampilMovieDenganReview);
router.get("/:id", movieController.TampilMovieById);
router.post("/", movieController.TambahMovie);
router.put("/:id", movieController.UbahMovie);
router.delete("/:id", movieController.HapusMovie);

module.exports = router;