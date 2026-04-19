// importar conexion a la db
const db = require("./db");

// -------- METODOS ---------
// obtener todos los topics
exports.getAllTopics = (callback) => {
    // hacer la consulta a la db
    const sql = `
        SELECT * FROM topics
        ORDER BY votes DESC
    `;

    // err = error o null ; rows = array de resultados
    db.all(sql, (err, rows) => {
        if (err) {
            return callback(err);
        }
        callback(null, rows);
    });

};

// crear un topic
exports.createTopic = (title, callback) => {
    // hacer la consulta a la db
    const sql = `
        INSERT INTO topics (title)
        VALUES (?)
    `;

    db.run(sql, [title], function (err) {
        if (err) {
            return callback(err);
        }

        // this.lastID = el id generado del insert que acabamos de hacer
        callback(null, {id: this.lastID, title, votes: 0});
    });
};

// votar por un topic
exports.voteTopic = (id, callback) => {
    const sql = `
        UPDATE topics
        SET votes = votes + 1
        WHERE id = ?
    `;

    db.run(sql, [id], function (err) {
        if (err) {
            return callback(err);
        }

        // this.changes = num de filas afectadas por el update que acabamos de hacer
        callback(null, this.changes);
    });
};

// eliminar topic
exports.deleteTopic = (id, callback) => {
    const sql = `DELETE FROM topics WHERE id = ?`;

    db.run(sql, [id], function (err) {
        if (err) {
        return callback(err);
        }

        // this.changes = num de filas afectadas por el delete que acabamos de hacer
        callback(null, this.changes);
    });
};

// actualizar topic
exports.updateTopic = (id, title, callback) => {
    const sql = `
        UPDATE topics
        SET title = ?
        WHERE id = ?
    `;

    db.run(sql, [title, id], function (err) {
        if (err) {
        return callback(err);
        }

        // this.changes indica cuántas filas se modificaron
        callback(null, this.changes);
    });
};

exports.unvoteTopic = (id, callback) => {
  const sql = `
    UPDATE topics
    SET votes = CASE 
      WHEN votes > 0 THEN votes - 1 
      ELSE 0 
    END
    WHERE id = ?
  `;

  db.run(sql, [id], function (err) {
    if (err) return callback(err);
    callback(null, this.changes);
  });
};
