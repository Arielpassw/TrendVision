
const axios = require("axios");
const env = require("../config/env");

// Cliente HTTP centralizado de Eulerstream
const eulerstreamClient = axios.create({
  baseURL: env.eulerstream.baseURL.replace(/\/+$/, ""),
  timeout: 20000,
  headers: {
    Accept: "application/json",
    "Content-Type": "application/json"
  }
});

/**
 * Ejecuta una petición GET a Eulerstream.
 */
async function requestEulerstream(endpoint, params = {}) {
  if (!env.eulerstream.apiKey) {
    const error = new Error(
      "La API Key de Eulerstream no está configurada."
    );
    error.status = 503;
    throw error;
  }

  try {
    const response = await eulerstreamClient.get(endpoint, {
      params,
      headers: {
        "x-api-key": env.eulerstream.apiKey
      }
    });

    return response.data;
  } catch (err) {
    console.error(
      "Error al consultar Eulerstream:",
      err.response?.status || err.code || err.message
    );

    const error = new Error(
      err.response?.data?.message ||
      "No fue posible obtener información de Eulerstream."
    );

    error.status = 502;
    error.cause = err;

    throw error;
  }
}

/**
 * Obtener videos publicados por un usuario.
 * Primera página disponible con cualquier API Key.
 */
async function getUserVideos(uniqueId, cursor) {
  const params = {};

  if (cursor) {
    params.cursor = cursor;
  }

  return requestEulerstream(
    `/tiktok/users/${encodeURIComponent(uniqueId)}/videos`,
    params
  );
}

/**
 * Obtener videos de un hashtag.
 * La primera página está disponible con cualquier API Key.
 */
async function getHashtagVideos(hashtag, page = 0) {
  return requestEulerstream(
    `/tiktok/tags/${encodeURIComponent(hashtag)}/videos`,
    { page }
  );
}

/**
 * Obtener comentarios de un video.
 * La primera página está disponible con cualquier API Key.
 */
async function getVideoComments(videoId, page = 0) {
  return requestEulerstream(
    `/tiktok/videos/${encodeURIComponent(videoId)}/comments`,
    { page }
  );
}

/**
 * Obtener información básica del perfil.
 * Requiere verificar el acceso según el plan contratado.
 */
async function getBasicProfile(uniqueId) {
  return requestEulerstream(
    `/tiktok/users/${encodeURIComponent(uniqueId)}/profile/basic`
  );
}

/**
 * Obtener información completa del perfil.
 * Requiere verificar el acceso según el plan contratado.
 */
async function getFullProfile(uniqueId) {
  return requestEulerstream(
    `/tiktok/users/${encodeURIComponent(uniqueId)}/profile`
  );
}

module.exports = {
  getUserVideos,
  getHashtagVideos,
  getVideoComments,
  getBasicProfile,
  getFullProfile
};
