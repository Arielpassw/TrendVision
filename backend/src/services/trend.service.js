
/**
 * Servicio de cálculo de tendencias para TrendVision.
 *
 * Calcula:
 * - Popularidad.
 * - Interacción.
 * - Vigencia.
 * - Relevancia temática.
 * - Puntuación general.
 */

const {
  getTopicKeywords,
  getTopicHashtags,
  normalizeText,
  normalizeTopicIds
} = require("../models/user-preferences.model");

const WEIGHTS = {
  relevance: 0.30,
  interaction: 0.30,
  popularity: 0.20,
  freshness: 0.20
};

function limitar(valor, minimo = 0, maximo = 100) {
  return Math.max(minimo, Math.min(maximo, valor));
}

/**
 * Calcula la popularidad mediante una escala logarítmica.
 */
function calculatePopularity(views, maxViews) {
  const actualViews = Math.max(0, Number(views) || 0);
  const maximum = Math.max(0, Number(maxViews) || 0);

  if (actualViews === 0 || maximum === 0) {
    return 0;
  }

  return limitar(
    (Math.log1p(actualViews) / Math.log1p(maximum)) * 100
  );
}

/**
 * Calcula el índice de interacción.
 *
 * Se utilizan las siguientes ponderaciones:
 * Likes: 1
 * Comentarios: 2
 * Compartidos: 3
 * Guardados: 2.5
 *
 * El resultado se expresa como una tasa ponderada
 * por cada 100 visualizaciones.
 *
 * Se aplica una transformación para limitar
 * el resultado a un máximo de 100.
 */
function calculateInteraction(indicators = {}) {
  const views = Math.max(0, Number(indicators.views) || 0);

  if (views === 0) {
    return 0;
  }

  const likes = Math.max(0, Number(indicators.likes) || 0);
  const comments = Math.max(0, Number(indicators.comments) || 0);
  const shares = Math.max(0, Number(indicators.shares) || 0);
  const saves = Math.max(0, Number(indicators.saves) || 0);

  const weightedInteractions =
    likes +
    comments * 2 +
    shares * 3 +
    saves * 2.5;

  const rate = (weightedInteractions / views) * 100;

  // Transformación creciente que mantiene el resultado entre 0 y 100.
  return limitar((rate / (rate + 10)) * 100);
}

/**
 * Calcula la vigencia del video.
 *
 * Vida media inicial: 168 horas (7 días).
 */
function calculateFreshness(createdAt, referenceDate = new Date()) {
  const publishedAt = new Date(createdAt);
  const reference = new Date(referenceDate);

  if (
    Number.isNaN(publishedAt.getTime()) ||
    Number.isNaN(reference.getTime())
  ) {
    return 0;
  }

  const hoursElapsed = Math.max(
    0,
    (reference.getTime() - publishedAt.getTime()) / 3600000
  );

  const freshness = Math.pow(2, -hoursElapsed / 168);

  return limitar(freshness * 100);
}

/**
 * Calcula la relevancia temática.
 *
 * Compara:
 * - Descripción del video.
 * - Hashtags del video.
 * - Palabras clave de las categorías elegidas.
 *
 * Se asigna:
 * 60 puntos por coincidencia de palabras clave.
 * 40 puntos por coincidencia de hashtags.
 */
function calculateRelevance(video, selectedTopicIds = []) {
  const topicIds = normalizeTopicIds(selectedTopicIds);

  if (topicIds.length === 0) {
    return 0;
  }

  const description = normalizeText(video.description || "");
  const hashtags = (video.hashtags || [])
    .map(normalizeText);

  const keywords = new Set();
  const topicHashtags = new Set();

  for (const topicId of topicIds) {
    getTopicKeywords(topicId).forEach((keyword) => {
      keywords.add(normalizeText(keyword));
    });

    getTopicHashtags(topicId).forEach((hashtag) => {
      topicHashtags.add(normalizeText(hashtag));
    });
  }

  const keywordMatches = [...keywords].filter(
    (keyword) => keyword && description.includes(keyword)
  ).length;

  const hashtagMatches = hashtags.filter(
    (hashtag) => topicHashtags.has(hashtag)
  ).length;

  const keywordScore = keywords.size > 0
    ? (keywordMatches / keywords.size) * 60
    : 0;

  const hashtagScore = topicHashtags.size > 0
    ? (new Set(hashtags.filter((tag) => topicHashtags.has(tag))).size /
        topicHashtags.size) * 40
    : 0;

  return limitar(keywordScore + hashtagScore);
}

/**
 * Calcula los indicadores y la puntuación general
 * de un video.
 */
function calculateTrend(video, options = {}) {
  const indicators = video.indicators || {};

  const popularity = calculatePopularity(
    indicators.views,
    options.maxViews
  );

  const interaction = calculateInteraction(indicators);

  const freshness = calculateFreshness(
    video.createdAt,
    options.referenceDate
  );

  const relevance = calculateRelevance(
    video,
    options.selectedTopicIds || []
  );

  const score =
    relevance * WEIGHTS.relevance +
    interaction * WEIGHTS.interaction +
    popularity * WEIGHTS.popularity +
    freshness * WEIGHTS.freshness;

  return {
    ...video,

    trendIndicators: {
      relevance: Number(relevance.toFixed(2)),
      interaction: Number(interaction.toFixed(2)),
      popularity: Number(popularity.toFixed(2)),
      freshness: Number(freshness.toFixed(2)),
      score: Number(score.toFixed(2))
    }
  };
}

/**
 * Calcula las tendencias de una lista de videos.
 *
 * Todos los videos se evalúan usando el mismo máximo
 * de visualizaciones para mantener una escala comparable.
 */
function calculateTrends(videos, options = {}) {
  if (!Array.isArray(videos) || videos.length === 0) {
    return [];
  }

  const maxViews = Math.max(
    ...videos.map((video) =>
      Math.max(0, Number(video.indicators?.views) || 0)
    )
  );

  const calculationOptions = {
    ...options,
    maxViews
  };

  return videos
    .map((video) => calculateTrend(video, calculationOptions))
    .sort(
      (a, b) =>
        b.trendIndicators.score - a.trendIndicators.score
    );
}

module.exports = {
  WEIGHTS,
  calculatePopularity,
  calculateInteraction,
  calculateFreshness,
  calculateRelevance,
  calculateTrend,
  calculateTrends
};
