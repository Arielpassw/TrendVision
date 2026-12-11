
const eulerstreamService = require("../services/eulerstream.service");

// Mapeo de videos
const { mapVideos } = require("../utils/video.mapper");

// Obtener videos de un usuario
async function obtenerVideosUsuario(req, res, next) {
  try {
    const { uniqueId } = req.params;
    const { cursor } = req.query;

    if (!uniqueId || !uniqueId.trim()) {
      return res.status(400).json({
        success: false,
        message: "Debes proporcionar un nombre de usuario de TikTok."
      });
    }

    const data = await eulerstreamService.getUserVideos(
      uniqueId.trim(),
      cursor
    );

    const mappedData = {
      ...data,
      videos: mapVideos(data?.videos)
    };

    return res.status(200).json({
      success: true,
      source: "Eulerstream",
      data: mappedData
    });
  } catch (error) {
    next(error);
  }
}

// Obtener videos por hashtag
async function obtenerVideosHashtag(req, res, next) {
  try {
    const { hashtag } = req.params;
    const page = Number(req.query.page ?? 0);

    if (!hashtag || !hashtag.trim()) {
      return res.status(400).json({
        success: false,
        message: "Debes proporcionar un hashtag."
      });
    }

    if (!Number.isInteger(page) || page < 0) {
      return res.status(400).json({
        success: false,
        message: "El parámetro page debe ser un entero mayor o igual a 0."
      });
    }

    const data = await eulerstreamService.getHashtagVideos(
      hashtag.trim().replace(/^#/, ""),
      page
    );

    const mappedData = {
      ...data,
      videos: mapVideos(data?.videos)
    };

    return res.status(200).json({
      success: true,
      source: "Eulerstream",
      data: mappedData
    });
  } catch (error) {
    next(error);
  }
}

// Obtener comentarios de un video
async function obtenerComentariosVideo(req, res, next) {
  try {
    const { videoId } = req.params;
    const page = Number(req.query.page ?? 0);

    if (!/^\d+$/.test(videoId)) {
      return res.status(400).json({
        success: false,
        message: "El ID del video debe ser numérico."
      });
    }

    if (!Number.isInteger(page) || page < 0) {
      return res.status(400).json({
        success: false,
        message: "El parámetro page debe ser un entero mayor o igual a 0."
      });
    }

    const data = await eulerstreamService.getVideoComments(
      videoId,
      page
    );

    return res.status(200).json({
      success: true,
      source: "Eulerstream",
      data
    });
  } catch (error) {
    next(error);
  }
}

module.exports = {
  obtenerVideosUsuario,
  obtenerVideosHashtag,
  obtenerComentariosVideo
};
