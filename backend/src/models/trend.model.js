
/**
 * Modelo de tendencias para TrendVision.
 *
 * Define una estructura uniforme para los videos
 * obtenidos desde Eulerstream.
 *
 * No realiza cálculos de popularidad ni recomendaciones.
 */

function obtenerObjeto(valor) {
  return valor && typeof valor === "object" && !Array.isArray(valor)
    ? valor
    : {};
}

function obtenerArray(valor) {
  return Array.isArray(valor) ? valor : [];
}

function obtenerTexto(valor, defecto = null) {
  return typeof valor === "string" && valor.trim() !== ""
    ? valor.trim()
    : defecto;
}

function obtenerNumero(valor, defecto = 0) {
  const numero = Number(valor);

  return Number.isFinite(numero) && numero >= 0
    ? numero
    : defecto;
}

function obtenerBooleano(valor) {
  return valor === true;
}

/**
 * Normaliza una fecha.
 * Devuelve una fecha ISO válida o null.
 */
function normalizarFecha(valor) {
  if (typeof valor !== "string" || valor.trim() === "") {
    return null;
  }

  const fecha = new Date(valor);

  return Number.isNaN(fecha.getTime())
    ? null
    : fecha.toISOString();
}

/**
 * Normaliza las estadísticas del video.
 */
function normalizarIndicadores(statsData, mediaData) {
  const stats = obtenerObjeto(statsData);
  const media = obtenerObjeto(mediaData);

  return {
    views: obtenerNumero(stats.views),
    likes: obtenerNumero(stats.likes),
    comments: obtenerNumero(stats.comments),
    shares: obtenerNumero(stats.shares),
    saves: obtenerNumero(stats.saves),

    durationSeconds: obtenerNumero(media.duration),
    width: obtenerNumero(media.width),
    height: obtenerNumero(media.height)
  };
}

/**
 * Normaliza la información del autor.
 */
function normalizarAutor(authorData) {
  const author = obtenerObjeto(authorData);
  const avatar = obtenerObjeto(author.avatar);

  return {
    id: obtenerTexto(author.id),
    username: obtenerTexto(author.username),
    nickname: obtenerTexto(author.nickname),
    verified: obtenerBooleano(author.verified),

    avatarUrl:
      obtenerTexto(avatar.medium) ||
      obtenerTexto(avatar.thumbnail) ||
      obtenerTexto(avatar.large)
  };
}

/**
 * Normaliza los hashtags.
 */
function normalizarHashtags(hashtagsData) {
  return obtenerArray(hashtagsData)
    .map((hashtag) => {
      const item = obtenerObjeto(hashtag);
      return obtenerTexto(item.name);
    })
    .filter(Boolean);
}

/**
 * Construye un objeto de tendencia a partir
 * de un video previamente normalizado.
 *
 * Retorna null si el video no tiene un ID válido.
 */
function normalizeTrend(videoData) {
  const video = obtenerObjeto(videoData);

  const id = obtenerTexto(video.id);

  if (!id) {
    return null;
  }

  const author = normalizarAutor(video.author);
  const media = obtenerObjeto(video.media);
  const sound = obtenerObjeto(video.sound);

  return {
    id,

    description: obtenerTexto(video.description, ""),

    createdAt: normalizarFecha(video.createdAt),

    language: obtenerTexto(video.language),

    author,

    indicators: normalizarIndicadores(
      video.stats,
      media
    ),

    media: {
      coverUrl: obtenerTexto(media.coverUrl),
      dynamicCoverUrl: obtenerTexto(media.dynamicCoverUrl),
      videoUrl: obtenerTexto(media.videoUrl)
    },

    hashtags: normalizarHashtags(video.hashtags),

    sound: {
      id: obtenerTexto(sound.id),
      title: obtenerTexto(sound.title),
      author: obtenerTexto(sound.author)
    },

    metadata: {
      location: obtenerObjeto(video.location),
      playlistId: obtenerTexto(video.playlistId),
      isAd: obtenerBooleano(video.isAd),
      isAiGenerated: obtenerBooleano(video.isAiGenerated)
    }
  };
}

/**
 * Normaliza una lista de videos.
 * Descarta elementos que no tengan un ID válido.
 */
function normalizeTrends(videosData) {
  return obtenerArray(videosData)
    .map(normalizeTrend)
    .filter(Boolean);
}

module.exports = {
  normalizeTrend,
  normalizeTrends
};
