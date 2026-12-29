
const db = require("../models/index._model");

const ModelUser = db.ModelUser;
const ModelReview = db.ModelReview;
const ModelMovie = db.ModelMovie;

const Tampil = async (req, res) => {
  try {
    const users = await ModelUser.findAll();

    return res.status(200).json({
      message: "Berhasil mengambil semua data user",
      data: users,
    });

  } catch (error) {
    console.error("ERROR GET ALL:", error);

    return res.status(500).json({
      message: "Terjadi kesalahan",
      error: error.message,
    });
  }
};

const Tambah = async (req, res) => {
  try {
    const { username, email, password } = req.body;

    const user = await ModelUser.create({
      username,
      email,
      password,
      created_at: new Date(),
    });

    return res.status(201).json({
      message: "Berhasil menambahkan user",
      data: user,
    });

  } catch (error) {
    console.error("ERROR CREATE:", error);

    return res.status(400).json({
      message: "Terjadi kesalahan",
      error: error.message,
    });
  }
};

const TampilById = async (req, res) => {
  try {
    const { id } = req.params;

    const user = await ModelUser.findByPk(id);

    if (!user) {
      return res.status(404).json({
        message: "User tidak ditemukan",
      });
    }

    return res.status(200).json({
      message: "Berhasil mengambil data user",
      data: user,
    });

  } catch (error) {
    console.error("ERROR GET BY ID:", error);

    return res.status(500).json({
      message: "Terjadi kesalahan",
      error: error.message,
    });
  }
};

const Ubah = async (req, res) => {
  try {
    const { id } = req.params;

    const user = await ModelUser.findByPk(id);

    if (!user) {
      return res.status(404).json({
        message: "User tidak ditemukan",
      });
    }

    const { username, email, password } = req.body;

    await user.update({
      username,
      email,
      password,
    });

    return res.status(200).json({
      message: "Berhasil mengubah data user",
      data: user,
    });

  } catch (error) {
    console.error("ERROR UPDATE:", error);

    return res.status(500).json({
      message: "Terjadi kesalahan",
      error: error.message,
    });
  }
};

const Hapus = async (req, res) => {
  try {
    const { id } = req.params;

    const user = await ModelUser.findByPk(id);

    if (!user) {
      return res.status(404).json({
        message: "User tidak ditemukan",
      });
    }

    await user.destroy();

    return res.status(200).json({
      message: "Berhasil menghapus user",
    });

  } catch (error) {
    console.error("ERROR DELETE:", error);

    return res.status(500).json({
      message: "Terjadi kesalahan",
      error: error.message,
    });
  }
};

const TampilDenganReview = async (req, res) => {
  try {
    const users = await ModelUser.findAll({
      attributes: ["id", "username"],
      include: [
        {
          model: ModelReview,
          as: "reviews",
          include: [
            {
              model: ModelMovie,
              as: "movie",
            },
          ],
        },
      ],
    });

    return res.status(200).json({
      message: "Berhasil mengambil data user beserta review dan movie",
      data: users,
    });

  } catch (error) {
    console.error("ERROR JOIN USER REVIEW MOVIE:", error);

    return res.status(500).json({
      message: "Terjadi kesalahan",
      error: error.message,
    });
  }
};

module.exports = {
  Tampil,
  Tambah,
  TampilById,
  Ubah,
  Hapus,
  TampilDenganReview
};
