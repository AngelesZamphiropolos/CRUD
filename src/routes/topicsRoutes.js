// importar express
const express = require("express");

// crear un mini-router
const router = express.Router();

// importar el controller
const topicsController = require("../controllers/topicsController");


// GET /topics
router.get("/", topicsController.getAllTopics);

// POST /topics
router.post("/", topicsController.createTopic);

// DELETE /topics/:id
router.delete("/:id", topicsController.deleteTopic);

// PUT /topics/:id
router.put("/:id", topicsController.updateTopic)

// POST /topics/:id/vote
router.post("/:id/vote", topicsController.voteTopic);

// POST /topics/:id/delete
router.post("/:id/delete", topicsController.deleteTopic);

// POST /topics/:id/unvote
router.post("/:id/unvote", topicsController.unvoteTopic);



// exportar router
module.exports = router;