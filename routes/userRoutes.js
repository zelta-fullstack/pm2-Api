
const express = require("express");
const router = express.Router();

const userController = require("../controllers/userController");

router.get("/", userController.Tampil);
router.get("/with-reviews", userController.TampilDenganReview);
router.get("/:id", userController.TampilById);

router.post("/", userController.Tambah);
router.put("/:id", userController.Ubah);
router.delete("/:id", userController.Hapus);

module.exports = router;
