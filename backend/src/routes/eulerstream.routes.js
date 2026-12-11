
const express = require("express");
const router = express.Router();

const {
  obtenerVideosUsuario,
  obtenerVideosHashtag,
  obtenerComentariosVideo
} = require("../controllers/eulerstream.controller");

// GET /api/eulerstream/users/:uniqueId/videos
router.get(
  "/users/:uniqueId/videos",
  obtenerVideosUsuario
);
// Videos por hashtag
router.get(
  "/hashtags/:hashtag/videos",
  obtenerVideosHashtag
);

// Comentarios de un video
router.get(
  "/videos/:videoId/comments",
  obtenerComentariosVideo
);

module.exports = router;
