
const eulerstreamService = require("../services/eulerstream.service");
const { mapVideos } = require("../utils/video.mapper");
const { normalizeTrends } = require("../models/trend.model");
const {
  recommendVideos
} = require("../services/recommendation.service");
const {
  normalizeTopicIds
} = require("../models/user-preferences.model");

/**
 * Genera recomendaciones a partir de videos de Eulerstream.
 *
 * POST /api/recommendations
 */
async function obtenerRecomendaciones(req, res, next) {
  try {
    const {
      source,
      selectedTopicIds = [],
      history = []
    } = req.body || {};

    // Validar la fuente de los videos.
    if (!source || typeof source !== "object" || Array.isArray(source)) {
      return res.status(400).json({
        success: false,
        message: "Debes proporcionar una fuente de videos."
      });
    }

    if (!["user", "hashtag"].includes(source.type)) {
      return res.status(400).json({
        success: false,
        message: "El tipo de fuente debe ser user o hashtag."
      });
    }

    // Validar preferencias.
    if (!Array.isArray(selectedTopicIds)) {
      return res.status(400).json({
        success: false,
        message: "selectedTopicIds debe ser un arreglo."
      });
    }

    // Validar historial.
    if (!Array.isArray(history)) {
      return res.status(400).json({
        success: false,
        message: "history debe ser un arreglo."
      });
    }

    if (history.length > 500) {
      return res.status(400).json({
        success: false,
        message: "El historial no puede superar 500 interacciones."
      });
    }

    // Consultar la primera página de Eulerstream.
    let data;
    let sourceValue;

    if (source.type === "user") {
      if (
        typeof source.uniqueId !== "string" ||
        !source.uniqueId.trim()
      ) {
        return res.status(400).json({
          success: false,
          message: "Debes proporcionar un nombre de usuario de TikTok."
        });
      }

      sourceValue = source.uniqueId.trim().replace(/^@/, "");

      data = await eulerstreamService.getUserVideos(sourceValue);
    }

    if (source.type === "hashtag") {
      if (
        typeof source.hashtag !== "string" ||
        !source.hashtag.trim()
      ) {
        return res.status(400).json({
          success: false,
          message: "Debes proporcionar un hashtag."
        });
      }

      sourceValue = source.hashtag.trim().replace(/^#/, "");

      data = await eulerstreamService.getHashtagVideos(
        sourceValue,
        0
      );
    }

    // Comprobar la estructura recibida desde Eulerstream.
    if (!Array.isArray(data?.videos)) {
      const error = new Error(
        "Eulerstream devolvió una estructura de videos inesperada."
      );

      error.status = 502;
      throw error;
    }

    // Primera normalización: estructura uniforme de TrendVision.
    const mappedVideos = mapVideos(data.videos);

    // Segunda normalización: estructura requerida por el motor.
    const normalizedVideos = normalizeTrends(mappedVideos);

    // Normalizar las preferencias seleccionadas.
    const normalizedTopics = normalizeTopicIds(selectedTopicIds);

    // Calcular las recomendaciones.
    const recommendations = recommendVideos(
      normalizedVideos,
      {
        selectedTopicIds: normalizedTopics,
        history,
        referenceDate: new Date()
      }
    );

    return res.status(200).json({
      success: true,
      source: "Eulerstream",
      data: {
        source: {
          type: source.type,
          value: sourceValue
        },
        total: recommendations.length,
        selectedTopicIds: normalizedTopics,
        recommendations
      }
    });
  } catch (error) {
    next(error);
  }
}

module.exports = {
  obtenerRecomendaciones
};
