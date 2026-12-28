const db = require("./models/index._model");

const testRelasi = async () => {
    try {
        const movies = await db.ModelMovie.findAll({
            include: [
                {
                    model: db.ModelGenre,
                    as: "genres",
                },
            ],
        });

        console.log(JSON.stringify(movies, null, 2));

    } catch (error) {
        console.error("GAGAL TEST RELASI:", error);
    }
};

testRelasi();