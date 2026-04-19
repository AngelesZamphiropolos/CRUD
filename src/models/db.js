// ----------- CREACIÓN DE BASE DE DATOS -----------

// importar slqlite3 y activar verbose que seria para mostrar errores mas detallados
const sqlite3 = require("sqlite3").verbose();
const path = require("path");

// Ruta absoluta al archivo de la base de datos
// path.join() genera rutas portables y seguras entre SO
const dbPath = path.join(__dirname, "../../data/database.sqlite");

// Crear (o abrir) la base de datos
const db = new sqlite3.Database(dbPath, (err) => {
  if (err) {
    console.error("Error al conectar con SQLite:", err.message);
  } else {
    console.log("Conectado a SQLite");
  }
});

module.exports = db;