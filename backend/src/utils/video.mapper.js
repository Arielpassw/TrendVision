
/**
 * Convierte los videos recibidos desde Eulerstream
 * a una estructura uniforme para TrendVision.
 */

function obtenerTexto(valor, defecto = null) {
  return typeof valor === "string" && valor.trim() !== ""
    ? valor.trim()
    : defecto;
}

function obtenerNumero(valor, defecto = 0) {
  const numero = Number(valor);

  return Number.isFinite(numero) ? numero : defecto;
}

function obtenerObjeto(valor) {
  return valor && typeof valor === "object" && !Array.isArray(valor)
    ? valor
    : {};
}

function obtenerArray(valor) {
  return Array.isArray(valor) ? valor : [];
}

/**
 * Normaliza la información del autor.
 */
function mapAuthor(authorData) {
  const author = obtenerObjeto(authorData);
  const avatar = obtenerObjeto(author.avatar);

  return {
    id: obtenerTexto(author.id),
    username: obtenerTexto(author.unique_id),
    nickname: obtenerTexto(author.nickname),
    bio: obtenerTexto(author.bio),
    verified: Boolean(author.is_verified),

    avatar: {
      thumbnail: obtenerTexto(avatar.thumb),
      medium: obtenerTexto(avatar.medium),
      large: obtenerTexto(avatar.large)
    }
  };
}

/**
 * Normaliza las estadísticas del video.
 */
function mapStats(statsData) {
  const stats = obtenerObjeto(statsData);

  return {
    views: obtenerNumero(stats.play_count),
    likes: obtenerNumero(stats.like_count),
    comments: obtenerNumero(stats.comment_count),
    shares: obtenerNumero(stats.share_count),
    saves: obtenerNumero(stats.collect_count)
  };
}

/**
 * Normaliza la información multimedia.
 */
function mapMedia(mediaData) {
  const media = obtenerObjeto(mediaData);

  const renditions = obtenerArray(media.renditions);

  // Utiliza la primera URL disponible como alternativa.
  const renditionUrl = renditions
    .map((rendition) => obtenerArray(rendition.urls)[0])
    .find((url) => typeof url === "string" && url.trim() !== "");

  return {
    duration: obtenerNumero(media.duration),
    width: obtenerNumero(media.width),
    height: obtenerNumero(media.height),

    coverUrl: obtenerTexto(media.cover_url),
    dynamicCoverUrl: obtenerTexto(media.dynamic_cover_url),

    videoUrl:
      obtenerTexto(media.play_url) ||
      obtenerTexto(renditionUrl)
  };
}

/**
 * Normaliza la información del sonido.
 */
function mapSound(soundData) {
  const sound = obtenerObjeto(soundData);
  const cover = obtenerObjeto(sound.cover);

  return {
    id: obtenerTexto(sound.id),
    title: obtenerTexto(sound.title),
    author: obtenerTexto(sound.author_name),
    duration: obtenerNumero(sound.duration),
    original: Boolean(sound.original),
    copyrighted: Boolean(sound.copyrighted),

    coverUrl:
      obtenerTexto(cover.medium) ||
      obtenerTexto(cover.thumb) ||
      obtenerTexto(cover.large)
  };
}

/**
 * Normaliza los hashtags.
 */
function mapHashtags(hashtagsData) {
  return obtenerArray(hashtagsData).map((hashtag) => {
    const item = obtenerObjeto(hashtag);

    return {
      id: obtenerTexto(item.id),
      name: obtenerTexto(item.name)
    };
  });
}

/**
 * Normaliza las menciones.
 */
function mapMentions(mentionsData) {
  return obtenerArray(mentionsData).map((mention) => {
    const item = obtenerObjeto(mention);

    return {
      id: obtenerTexto(item.id),
      username: obtenerTexto(item.unique_id),
      nickname: obtenerTexto(item.nickname)
    };
  });
}

/**
 * Mapper principal de un video.
 */
function mapVideo(videoData) {
  const video = obtenerObjeto(videoData);

  return {
    id: obtenerTexto(video.id),
    description: obtenerTexto(video.description, ""),
    createdAt: obtenerTexto(video.created_at),
    language: obtenerTexto(video.language),

    author: mapAuthor(video.author),

    stats: mapStats(video.stats),

    media: mapMedia(video.media),

    sound: mapSound(video.sound),

    hashtags: mapHashtags(video.hashtags),

    mentions: mapMentions(video.mentions),

    location: obtenerObjeto(video.location),

    playlistId: obtenerTexto(video.playlist_id),

    isAd: Boolean(video.is_ad),
    isAiGenerated: Boolean(video.is_ai_generated)
  };
}

/**
 * Normaliza una lista completa de videos.
 */
function mapVideos(videosData) {
  return obtenerArray(videosData)
    .filter((video) => {
      const item = obtenerObjeto(video);
      return Boolean(obtenerTexto(item.id));
    })
    .map(mapVideo);
}

module.exports = {
  mapVideo,
  mapVideos
};
