// importar topicsModel
const TopicsModel = require("../models/topicsModel");

// --------- CONTROLLERS ----------
// listar topics
exports.getAllTopics = (req, res) => {
    // el controller llama al modelo getAllTopics
    TopicsModel.getAllTopics((err, topics) => {
        // si ocuriió algun error
        if (err) {
        return res.status(500).json({
            error: "Error al obtener los topics"
        });
        }
        // si no, devuelve los topics
        res.render("topics", { topics });
    });
};

// crear topic
exports.createTopic = (req, res) => {
    // obtener el title del body que manda en la petición
    const { title } = req.body;

    // validación para evitar strings vacíos, nulos o indefinidos
    if (!title || title.trim() === "") {
        return res.status(400).json({
            error: "El título es obligatorio"
        });
    }

    TopicsModel.createTopic(title, (err, newTopic) => {
        // si ocurre algun error
        if (err) {
        return res.status(500).json({
            error: "Error al crear el topic"
        });
        }

        res.redirect("/topics");
    });
};

// eliminar topic
exports.deleteTopic = (req, res) => {
    // obtener el parametro de la ruta de la peticion
    const { id } = req.params;

    // validación para id null
    if (!id) {
        return res.status(400).json({
            error: "ID requerido"
        });
    }

    TopicsModel.deleteTopic(id, (err, changes) => {
        if (err) {
            return res.status(500).json({
                error: "Error al eliminar el topic"
            });
        }

        if (changes === 0) {
            return res.status(404).json({
                error: "Topic no encontrado"
            });
        }

        // eliminado correctamente
        res.redirect("/topics");
    });
};

// actualizar topic
exports.updateTopic = (req, res) => {
    const { id } = req.params;
    const { title } = req.body;

    if (!id) {
        return res.status(400).json({
            error: "ID requerido"
        });
    }

    if (!title || title.trim() === "") {
        return res.status(400).json({
            error: "El título es obligatorio"
        });
    }

    TopicsModel.updateTopic(id, title, (err, changes) => {
        if (err) {
            return res.status(500).json({
                error: "Error al actualizar el topic"
            });
        }

        if (changes === 0) {
            return res.status(404).json({
                error: "Topic no encontrado"
            });
        }

        // ✅ CLAVE: NO redirect
        res.status(200).json({
            message: "Topic actualizado correctamente"
        });
    });
};

// votar topic
exports.voteTopic = (req, res) => {
    const { id } = req.params;

    // validación
    if (!id) {
        return res.status(400).json({
        error: "ID requerido"
        });
    }

    TopicsModel.voteTopic(id, (err, changes) => {
        if (err) {
            return res.status(500).json({
                error: "Error al votar"
            });
        }

        if (changes === 0) {
            return res.status(404).json({
                error: "Topic no encontrado"
            });
        }

        res.redirect("/topics");
    });
};

// eliminar voto
exports.unvoteTopic = (req, res) => {
  const { id } = req.params;

  TopicsModel.unvoteTopic(id, (err, changes) => {
    if (err) return res.status(500).send("Error al quitar voto");
    if (changes === 0) return res.status(404).send("Topic no encontrado");

    res.status(200).end();
  });
};
