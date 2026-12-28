const { Sequelize } = require('sequelize');

require('dotenv').config({ quiet: true });
const db = {
  username: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
  host: process.env.DB_HOST, 
  port: process.env.DB_PORT, 
  dialect: 'mysql',
  dialectOptions: { decimalNumbers: true }, // DECIMAL → angka
};

const sequelize = new Sequelize(
  `${db.database}`,
  `${db.username}`,
  `${db.password}`,
  {
    host: db.host,
    port: db.port,
    dialect: db.dialect,
    dialectOptions: db.dialectOptions,
  }
)

const cekKoneksi = async () =>{
  try {
    await sequelize.authenticate();
    console.log("koneksi berhasil")
  } catch (error){
    console.log("koneksi gagal", error)
    throw error
  }
};

module.exports = {
    db,
    sequelize,
    cekKoneksi
};