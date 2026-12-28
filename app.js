const express = require('express')
const app = express()
const PORT = 3000

const userRoutes =  require("./routes/userRoutes")
const movieRoutes =  require("./routes/movieRoutes")
const genreRoutes =  require("./routes/genreRoutes")

// const { connectRedis } = require("./config/redis")
// const authRoute = require("./routes/auth")
const { cekKoneksi } = require('./config/database')

app.use(express.json());
app.use("/Api/User", userRoutes)
app.use("/Api/Movie", movieRoutes)
app.use("/Api/Genre", genreRoutes)
const MulaiServer = async () =>{
  try {
    await cekKoneksi();
    // await connectRedis();

    app.listen(PORT, () => {
      console.log(`server berjalan dengan baik ${PORT}`);
    } );
  } catch (error) {
    console.error("Gagal menjalankan server:", error);
    process.exit(1);
  }
};



MulaiServer();
