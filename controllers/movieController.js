const db = require("../models/index._model");
const { Op } = require("sequelize");

const ModelMovie = db.ModelMovie;
const ModelGenre = db.ModelGenre;
const ModelReview = db.ModelReview;
const ModelUser = db.ModelUser;

const TampilMovie = async (req, res) => {
  try {
    const { title, sortBy, order, page, limit  } = req.query;
const currentPage = page === undefined ? 1 : Number(page);
const pageSize = limit === undefined ? 5 : Number(limit);
if (
  !Number.isInteger(currentPage) ||
  currentPage < 1 ||
  !Number.isInteger(pageSize) ||
  pageSize < 1 ||
  pageSize > 100
) {
  return res.status(400).json({
    message: "Page harus bilangan bulat positif dan limit harus antara 1 sampai 100",
  });
}
    const offset = (currentPage - 1) * pageSize;
    const allowedSort = ["title", "duration", "release_date", "movie_id"];
    const sortColumn = allowedSort.includes(sortBy)
  ? sortBy
  : "movie_id";
  const sortOrder = order === "DESC" ? "DESC" : "ASC";

const where = {};

if (title) {
  where.title = {
    [Op.like]: `%${title}%`,
  };
}

const result = await ModelMovie.findAndCountAll({
  where: where,
  order: [[sortColumn, sortOrder]],
  limit: pageSize,
  offset: offset,
});
const totalPages = Math.ceil(result.count / pageSize);

return res.status(200).json({
  message: "berhasil mengambil data movie",
  pagination: {
    currentPage,
    pageSize,
    totalData: result.count,
    totalPages,
  },
  data: result.rows,
});


  } catch (error) {
    console.error("GAGAL MENGAMBIL SEMUA DATA MOVIE", error);
    return res.status(500).json({
        message: "Terjadi kesalahan",
        error: error.message,
    })

  }
};

const TampilMovieById = async (req, res) => {
    try{
        const {id} = req.params;
        const Movie  = await ModelMovie.findByPk(id);

        if (!Movie  ){
            return res.status(404).json({
                message: "movie tidak ditemukan",
            });
        }
        return res.status(200).json({
            message: "Berhasil mengambil data movie",
            data: Movie ,
        });

// switch (Boolean(movie)) {
//     case false:
//         return res.status(404).json({
//             message: "Movie tidak ditemukan",
//         });

//     case true:
//         return res.status(200).json({
//             message: "Berhasil mengambil data movie",
//             data: movie,
//         });
// }
    } catch (error){
        console.error("ERROR GET BY ID:", error);

        return res.status(500).json({
            message: "terjadi kesalahan",
            error: error.message,
        });
    }

};

const TampilMovieDenganGenre = async (req, res) => {
    try {
        const movies = await ModelMovie.findAll({
            include: [
                {
                    model: ModelGenre,
                    as: "genres",
                },
            ],
        });

        return res.status(200).json({
            message: "Berhasil mengambil data movie beserta genre",
            data: movies,
        });

    } catch (error) {
        console.error("ERROR JOIN MOVIE GENRE:", error);

        return res.status(500).json({
            message: "Terjadi kesalahan",
            error: error.message,
        });
    }
};


const TambahMovie = async (req, res) => {
  try {
    const { title, synopsis, release_date, duration } = req.body;

    // Validasi title
    if (
      typeof title !== "string" ||
      title.trim().length === 0
    ) {
      return res.status(400).json({
        message: "Judul movie wajib diisi dan harus berupa teks",
      });
    }

    // Validasi synopsis
    if (synopsis !== undefined && synopsis !== null &&
        typeof synopsis !== "string") {
      return res.status(400).json({
        message: "Synopsis harus berupa teks",
      });
    }

    // Validasi release_date
    if (
      typeof release_date !== "string" ||
      !/^\d{4}-\d{2}-\d{2}$/.test(release_date)
    ) {
      return res.status(400).json({
        message: "Format tanggal harus YYYY-MM-DD",
      });
    }

    const tanggal = new Date(`${release_date}T00:00:00.000Z`);

    if (
      Number.isNaN(tanggal.getTime()) ||
      tanggal.toISOString().slice(0, 10) !== release_date
    ) {
      return res.status(400).json({
        message: "Tanggal rilis tidak valid",
      });
    }

    // Validasi duration
    if (
      !Number.isInteger(duration) ||
      duration <= 0 ||
      duration > 65535
    ) {
      return res.status(400).json({
        message: "Durasi harus bilangan bulat antara 1 sampai 65535 menit",
      });
    }

    const movie = await ModelMovie.create({
      title: title.trim(),
      synopsis,
      release_date,
      duration,
    });

    return res.status(201).json({
      message: "Data movie berhasil ditambahkan",
      data: movie,
    });

  } catch (error) {
    console.error("ERROR CREATE:", error);

    return res.status(500).json({
      message: "Terjadi kesalahan",
      error: error.message,
    });
  }
};



const UbahMovie = async (req, res) => {
  try {
    const { id } = req.params;

    const movie = await ModelMovie.findByPk(id);

    if (!movie) {
      return res.status(404).json({
        message: "Movie tidak ditemukan",
      });
    }

    const { title, synopsis, release_date, duration } = req.body;

    // Minimal satu field harus dikirim
    if (
      title === undefined &&
      synopsis === undefined &&
      release_date === undefined &&
      duration === undefined
    ) {
      return res.status(400).json({
        message: "Tidak ada data yang dikirim untuk diubah",
      });
    }

    // Validasi title jika dikirim
    if (title !== undefined) {
      if (
        typeof title !== "string" ||
        title.trim().length === 0
      ) {
        return res.status(400).json({
          message: "Judul movie wajib berupa teks dan tidak boleh kosong",
        });
      }
    }

    // Validasi synopsis jika dikirim
    if (
      synopsis !== undefined &&
      synopsis !== null &&
      typeof synopsis !== "string"
    ) {
      return res.status(400).json({
        message: "Synopsis harus berupa teks",
      });
    }

    // Validasi release_date jika dikirim
    if (release_date !== undefined) {
      if (
        typeof release_date !== "string" ||
        !/^\d{4}-\d{2}-\d{2}$/.test(release_date)
      ) {
        return res.status(400).json({
          message: "Format tanggal harus YYYY-MM-DD",
        });
      }

      const tanggal = new Date(`${release_date}T00:00:00.000Z`);

      if (
        Number.isNaN(tanggal.getTime()) ||
        tanggal.toISOString().slice(0, 10) !== release_date
      ) {
        return res.status(400).json({
          message: "Tanggal rilis tidak valid",
        });
      }
    }

    // Validasi duration jika dikirim
    if (duration !== undefined) {
      if (
        !Number.isInteger(duration) ||
        duration <= 0 ||
        duration > 65535
      ) {
        return res.status(400).json({
          message: "Durasi harus bilangan bulat antara 1 sampai 65535 menit",
        });
      }
    }

    const dataUpdate = {};

    if (title !== undefined) dataUpdate.title = title.trim();
    if (synopsis !== undefined) dataUpdate.synopsis = synopsis;
    if (release_date !== undefined) dataUpdate.release_date = release_date;
    if (duration !== undefined) dataUpdate.duration = duration;

    await movie.update(dataUpdate);

    return res.status(200).json({
      message: "Data movie berhasil diperbarui",
      data: movie,
    });

  } catch (error) {
    console.error("ERROR UPDATE:", error);

    return res.status(500).json({
      message: "Terjadi kesalahan",
      error: error.message,
    });
  }
};

const HapusMovie = async (req,res) => {
    try{
        
    const {id} = req.params;
    const movie = await ModelMovie.findByPk(id);

    if(!movie){
        return res.status(404).json({
            message: "ID TIDAK DI TEMUKAN",
        });
    }
    await movie.destroy();

    return res.status(200).json({
        message: "berhasil hapus data movie",
    });
    } catch (error) {
        console.error("ERROR DELETE:", error);

        return res.status(500).json({
            message: "terjadi kesalahan",
            error: error.message,
        });
    }
}

const TampilMovieDenganReview = async (req, res) => {
    try {
        const movies = await ModelMovie.findAll({
            include: [
                {
                    model: ModelReview,
                    as: "reviews",
                    include: [
                        {
                            model: ModelUser,
                            as: "user",
                            attributes: ["id", "username"],
                        },
                    ],
                },
            ],
        });

        return res.status(200).json({
            message: "Berhasil mengambil data movie beserta review dan user",
            data: movies,
        });

    } catch (error) {
        console.error("ERROR JOIN MOVIE REVIEW USER:", error);

        return res.status(500).json({
            message: "Terjadi kesalahan",
            error: error.message,
        });
    }
};

module.exports = {
  TampilMovie,
  TampilMovieById,
  TampilMovieDenganGenre,
  TampilMovieDenganReview,
  TambahMovie,
  UbahMovie,
  HapusMovie,
};
