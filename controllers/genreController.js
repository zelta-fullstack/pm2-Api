const ModelGenre = require("../models/genre_model");


const TampilGenre = async (req,res) =>{
    try{
        const genre = await ModelGenre.findAll();

        return res.status(200).json({
            message: "berhasil menampilkan semua data genre",
            data: genre,
        })
    } catch (error) {
        console.error("GAGA MENAMPILKAN SEMUA DATA GENRE",error);
            return res.status(500).json({
                message: "tejadi kesalahan",
                error: error.message,
            })
    }
}

const TampilGenreById = async (req,res)=>{
    try{
        const {id} = req.params;
        const genre= await ModelGenre.findByPk(id);

        if(!genre){
            return res.status(404).json({
                message: "Genre tidak ditemukan",
            })
        }
        return res.status(200).json({
            message: "Genre berhasil di tampilkan berdasarkan id",
            data: genre,
        })
    } catch (error){
        console.error("ERROR GET BY ID",error);
        return res.status(500).json({
            message: "terjadi kesalahan",
            error: error.message,
        })
    }
};

const TambahGenre = async (req,res) =>{
    try {
        const {genre_name, descrition_genre} = req.body;
        if(!genre_name){
            return res.status(400).json({
                message: "genre tidak boleh kosong"
            });

        }
        const genre = await ModelGenre.create({
            genre_name,
            descrition_genre,
        });

        return res.status(201).json({
            message:"data genre berhasil di tambah",
            data: genre,
        })
    } catch (error) {
        console.error("ERROR CREATE", error);

        return res.status(500).json({
            message: "terjadi kesalahan",
            error: error.message,
        })
    }
}

const UbahGenre = async  (req,res) =>{
    try{
        const {id} = req.params;
        const genre = await ModelGenre.findByPk(id);

        if(!genre){
            return res.status(404).json({
                message: "data untuk di rubah tidak di temukan",
            })
        }
        const {genre_name, descrition_genre} = req.body;
        await genre.update({
            genre_name,
            descrition_genre,
        })
        return res.status(200).json({
            message: "data genre berhasil dirubah",
            data: genre
        });
    
    } catch (error){
        console.error("ERROR UPDATE", error);

        return res.status(500).json({
            message: "terjadi kesalahan",
            error: error.message,
        });
    }

}

const HapusGenre = async  (req,res) =>{
    try{
        const {id} = req.params;
        const genre = await ModelGenre.findByPk(id);

        if(!genre){
            return res.status(404).json({
                message: "data untuk di hapus tidak di temukan",
            })
        }
        await genre.destroy();
        return res.status(200).json({
            message: "data genre berhasil dihapus",
        });
    
    } catch (error){
        console.error("ERROR DELETE", error);

        return res.status(500).json({
            message: "terjadi kesalahan",
            error: error.message,
        });
    }

}

module.exports = {
    TampilGenre,
    TampilGenreById,
    TambahGenre,
    UbahGenre,
    HapusGenre
}