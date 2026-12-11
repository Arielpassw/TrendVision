
const assert = require("node:assert/strict");

const {
  mapVideo,
  mapVideos
} = require("./video.mapper");

// Datos simulados basados en la estructura real de Eulerstream.
const videoEjemplo = {
  id: "7717997284763487508",
  description: "Video de prueba de TrendVision",
  created_at: "2026-12-11T10:51:22.000Z",
  language: "ja",

  author: {
    id: "6701514161706304513",
    unique_id: "tv_asahi_news",
    nickname: "TV Asahi News",
    bio: "Cuenta de noticias",
    is_verified: true,
    avatar: {
      thumb: "https://example.com/avatar-thumb.jpg",
      medium: "https://example.com/avatar-medium.jpg",
      large: "https://example.com/avatar-large.jpg"
    }
  },

  stats: {
    play_count: 447600,
    like_count: 3725,
    comment_count: 119,
    share_count: 237,
    collect_count: 469
  },

  media: {
    duration: 100,
    width: 720,
    height: 1280,
    cover_url: "https://example.com/cover.jpg",
    dynamic_cover_url: "https://example.com/dynamic-cover.jpg",
    play_url: "https://example.com/video.mp4",
    renditions: []
  },

  sound: {
    id: "123456",
    title: "Sonido original",
    author_name: "TV Asahi News",
    duration: 100,
    original: true,
    copyrighted: false,
    cover: {
      thumb: "https://example.com/sound.jpg"
    }
  },

  hashtags: [
    { id: "100", name: "noticias" },
    { id: "200", name: "tecnologia" }
  ],

  mentions: [],
  location: null,
  playlist_id: null,
  is_ad: false,
  is_ai_generated: true
};

console.log("\n========== PRUEBA 1: VIDEO INDIVIDUAL ==========");

const resultado = mapVideo(videoEjemplo);

assert.equal(resultado.id, videoEjemplo.id);
assert.equal(resultado.description, videoEjemplo.description);
assert.equal(resultado.author.username, "tv_asahi_news");
assert.equal(resultado.author.verified, true);
assert.equal(resultado.stats.views, 447600);
assert.equal(resultado.stats.likes, 3725);
assert.equal(resultado.stats.comments, 119);
assert.equal(resultado.media.duration, 100);
assert.equal(resultado.media.videoUrl, "https://example.com/video.mp4");
assert.equal(resultado.hashtags.length, 2);
assert.equal(resultado.hashtags[1].name, "tecnologia");

console.log("OK: video individual normalizado correctamente.");

console.log("\n========== PRUEBA 2: LISTA DE VIDEOS ==========");

const lista = mapVideos([
  videoEjemplo,
  {
    ...videoEjemplo,
    id: "999999999",
    description: "Segundo video"
  }
]);

assert.equal(lista.length, 2);
assert.equal(lista[0].id, videoEjemplo.id);
assert.equal(lista[1].id, "999999999");

console.log("OK: lista de videos normalizada correctamente.");

console.log("\n========== PRUEBA 3: VIDEO SIN ID ==========");

const listaConVideoInvalido = mapVideos([
  videoEjemplo,
  { description: "Video sin identificador" }
]);

assert.equal(listaConVideoInvalido.length, 1);

console.log("OK: se descartan videos sin identificador.");

console.log("\n========== PRUEBA 4: LISTA VACÍA ==========");

const listaVacia = mapVideos([]);

assert.deepEqual(listaVacia, []);

console.log("OK: lista vacía procesada correctamente.");

console.log("\n========== PRUEBA 5: CAMPOS OPCIONALES ==========");

const videoMinimo = mapVideo({
  id: "123456",
  description: "Video mínimo"
});

assert.equal(videoMinimo.id, "123456");
assert.equal(videoMinimo.author.username, null);
assert.equal(videoMinimo.stats.views, 0);
assert.equal(videoMinimo.media.duration, 0);
assert.deepEqual(videoMinimo.hashtags, []);

console.log("OK: campos opcionales manejados correctamente.");

console.log("\n==============================================");
console.log("TODAS LAS PRUEBAS FINALIZARON CORRECTAMENTE.");
console.log("==============================================");
