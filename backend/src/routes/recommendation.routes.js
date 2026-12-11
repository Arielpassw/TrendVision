
const express = require("express");
const router = express.Router();

const {
  obtenerRecomendaciones
} = require("../controllers/recommendation.controller");

// POST /api/recommendations
router.post("/", obtenerRecomendaciones);

module.exports = router;
