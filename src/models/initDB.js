// ----------- CREAR TABLA -----------

// conectar a la base de datos
const db = require("./db");

// crear la tabla topics
db.run(`
    CREATE TABLE IF NOT EXISTS topics (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        title TEXT NOT NULL,
        votes INTEGER DEFAULT 0
    )
    `, (err) => {
        if (err) {
            console.error("Error creando la tabla topics", err.message);
        } else {
            console.log("Tabla topics creada o ya existente");
        }

    });