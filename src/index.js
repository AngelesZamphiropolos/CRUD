// ------------- SERVIDOR ---------------

// importar framework express
const express = require("express");
// crear una app express (servidor configurable)
const app = express();
// módulo para trabajar con rutas de forma segura y portable
const path = require("path");

// middleware para JSON (lee json y convierte a texto)
app.use(express.json());
// si llega un formulario HTML, convierte en un objeto JS y agrega en req.body
app.use(express.urlencoded({ extended: true }));
// cuando el navegador pide un archivo por URL, lo busca en la carpeta public
app.use(express.static(path.join(__dirname, "public")));


// ---------- Configurar EJS -----------
// view engine le dice a express que motor usar 
app.set("view engine", "ejs");

// view carpeta donde estarán los .ejs
app.set("views", path.join(__dirname, "views"));
// -------------------------------------


// importar routes
const topicsRoutes = require("./routes/topicsRoutes");
// montar routes
app.use("/topics", topicsRoutes);


// arrancar servidor
const PUERTO = 3000;
app.listen(PUERTO, () => {
    console.log(`Servidor escuchando en http://localhost:${PUERTO}/topics`);
});
