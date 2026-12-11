
/**
 * Servicio de recomendaciones de TrendVision.
 *
 * Responsabilidades:
 * - Identificar las categorías de un video.
 * - Interpretar el historial de interacciones.
 * - Calcular afinidad temática del usuario.
 * - Combinar afinidad e indicadores de tendencias.
 *
 * No consulta Eulerstream ni almacena datos.
 */

const {
  TOPICS,
  normalizeText,
  normalizeTopicIds,
  getTopicKeywords,
  getTopicHashtags
} = require("../models/user-preferences.model");

const { calculateTrends } = require("./trend.service");

// Pesos iniciales de las interacciones.
const INTERACTION_WEIGHTS = {
  share: 5,
  save: 4,
  like: 3,
  complete_watch: 2,
  comment: 2,
  partial_watch: 1,
  fast_skip: -2
};

// Peso del historial cuando existen interacciones válidas.
const HISTORY_WEIGHT = 0.20;

/**
 * Obtiene una descripción y hashtags de un contenido.
 */
function obtenerContenido(contentData) {
  const content = contentData && typeof contentData === "object"
    ? contentData
    : {};

  return {
    description: normalizeText(content.description || ""),
    hashtags: Array.isArray(content.hashtags)
      ? content.hashtags
          .map((item) => {
            if (typeof item === "string") {
              return normalizeText(item.replace(/^#/, ""));
            }

            if (item && typeof item.name === "string") {
              return normalizeText(item.name.replace(/^#/, ""));
            }

            return "";
          })
          .filter(Boolean)
      : []
  };
}

/**
 * Identifica las categorías de un video.
 *
 * Utiliza:
 * - Coincidencias de palabras clave en la descripción.
 * - Coincidencias exactas de hashtags.
 *
 * Devuelve las categorías encontradas ordenadas
 * de mayor a menor coincidencia.
 */
function inferTopicIds(contentData) {
  const content = obtenerContenido(contentData);

  const matches = [];

  for (const topic of TOPICS) {
    const keywords = getTopicKeywords(topic.id)
      .map(normalizeText);

    const topicHashtags = getTopicHashtags(topic.id)
      .map(normalizeText);

    const keywordMatches = keywords.filter(
      (keyword) =>
        keyword && content.description.includes(keyword)
    ).length;

    const hashtagMatches = content.hashtags.filter(
      (hashtag) => topicHashtags.includes(hashtag)
    ).length;

    const score = keywordMatches + hashtagMatches * 2;

    if (score > 0) {
      matches.push({
        topicId: topic.id,
        score
      });
    }
  }

  return matches
    .sort((a, b) => b.score - a.score)
    .map((item) => item.topicId);
}

/**
 * Construye la afinidad del usuario por categoría
 * utilizando el historial de interacciones.
 */
function buildTopicAffinity(history = []) {
  const topicScores = {};

  for (const topic of TOPICS) {
    topicScores[topic.id] = 0;
  }

  if (!Array.isArray(history)) {
    return topicScores;
  }

  for (const event of history) {
    if (!event || typeof event !== "object") {
      continue;
    }

    const weight = INTERACTION_WEIGHTS[event.interaction];

    // Ignorar interacciones desconocidas.
    if (weight === undefined) {
      continue;
    }

    // La categoría se deduce del contenido del video.
    const topicIds = inferTopicIds(event.video);

    for (const topicId of topicIds) {
      topicScores[topicId] += weight;
    }
  }

  return topicScores;
}

/**
 * Convierte la afinidad acumulada en una escala de 0 a 100.
 */
function normalizeAffinity(topicScores) {
  const positiveScores = Object.values(topicScores)
    .filter((score) => score > 0);

  const maxScore = positiveScores.length > 0
    ? Math.max(...positiveScores)
    : 0;

  const normalized = {};

  for (const [topicId, score] of Object.entries(topicScores)) {
    normalized[topicId] = maxScore > 0
      ? Math.max(0, (score / maxScore) * 100)
      : 0;
  }

  return normalized;
}

/**
 * Calcula la afinidad histórica de un video.
 *
 * Si el video pertenece a varias categorías,
 * utiliza el promedio de sus afinidades.
 */
function calculateHistoryAffinity(video, topicAffinity) {
  const topicIds = inferTopicIds(video);

  if (topicIds.length === 0) {
    return 0;
  }

  const scores = topicIds.map(
    (topicId) => topicAffinity[topicId] || 0
  );

  const average = scores.reduce(
    (total, score) => total + score,
    0
  ) / scores.length;

  return Number(average.toFixed(2));
}

/**
 * Genera recomendaciones personalizadas.
 *
 * Parámetros:
 * - videos: videos previamente normalizados.
 * - selectedTopicIds: preferencias explícitas.
 * - history: historial de interacciones.
 * - referenceDate: fecha de referencia para vigencia.
 *
 * Devuelve videos ordenados por puntuación final.
 */
function recommendVideos(videos, options = {}) {
  if (!Array.isArray(videos) || videos.length === 0) {
    return [];
  }

  const selectedTopicIds = normalizeTopicIds(
    options.selectedTopicIds || []
  );

  const history = Array.isArray(options.history)
    ? options.history
    : [];

  const hasHistory = history.some((event) =>
    event &&
    typeof event === "object" &&
    INTERACTION_WEIGHTS[event.interaction] !== undefined &&
    inferTopicIds(event.video).length > 0
  );

  const topicScores = buildTopicAffinity(history);
  const topicAffinity = normalizeAffinity(topicScores);

  // Calcula los indicadores generales de cada video.
  const trends = calculateTrends(videos, {
    selectedTopicIds,
    referenceDate: options.referenceDate
  });

  const recommendations = trends.map((video) => {
    const historyAffinity = calculateHistoryAffinity(
      video,
      topicAffinity
    );

    const trendScore = video.trendIndicators.score;

    // Sin historial válido, se conserva la puntuación
    // original del sistema de tendencias.
    const finalScore = hasHistory
      ? trendScore * (1 - HISTORY_WEIGHT) +
        historyAffinity * HISTORY_WEIGHT
      : trendScore;

    return {
      ...video,

      recommendation: {
        matchedTopics: inferTopicIds(video),
        historyAffinity,
        score: Number(finalScore.toFixed(2))
      }
    };
  });

  return recommendations.sort(
    (a, b) =>
      b.recommendation.score - a.recommendation.score
  );
}

module.exports = {
  INTERACTION_WEIGHTS,
  HISTORY_WEIGHT,
  inferTopicIds,
  buildTopicAffinity,
  normalizeAffinity,
  calculateHistoryAffinity,
  recommendVideos
};
