
/**
 * Modelo de preferencias de usuario para TrendVision.
 *
 * Define las categorías, palabras clave y hashtags
 * que utilizará el sistema de recomendaciones.
 */

// Catálogo inicial de categorías.
const TOPICS = [
  {
    id: "tecnologia",
    name: "Tecnología",
    keywords: [
      "tecnologia",
      "technology",
      "tech",
      "inteligencia artificial",
      "artificial intelligence",
      "software",
      "hardware",
      "programacion",
      "programming",
      "robotica",
      "robotics"
    ],
    hashtags: [
      "tecnologia",
      "technology",
      "tech",
      "inteligenciaartificial",
      "ai",
      "software",
      "programacion"
    ]
  },
  {
    id: "deportes",
    name: "Deportes",
    keywords: [
      "deportes",
      "deporte",
      "sports",
      "futbol",
      "football",
      "soccer",
      "baloncesto",
      "basketball",
      "tenis",
      "tennis",
      "voleibol",
      "volleyball"
    ],
    hashtags: [
      "deportes",
      "sports",
      "futbol",
      "football",
      "soccer",
      "basketball",
      "tenis"
    ]
  },
  {
    id: "musica",
    name: "Música",
    keywords: [
      "musica",
      "music",
      "canciones",
      "songs",
      "cantantes",
      "singers",
      "conciertos",
      "concerts",
      "album",
      "albums"
    ],
    hashtags: [
      "musica",
      "music",
      "canciones",
      "songs",
      "conciertos",
      "singers"
    ]
  },
  {
    id: "videojuegos",
    name: "Videojuegos",
    keywords: [
      "videojuegos",
      "gaming",
      "gamer",
      "video games",
      "gameplay",
      "consolas",
      "consoles",
      "playstation",
      "xbox",
      "nintendo"
    ],
    hashtags: [
      "videojuegos",
      "gaming",
      "gamer",
      "videogames",
      "gameplay",
      "playstation",
      "xbox",
      "nintendo"
    ]
  },
  {
    id: "noticias",
    name: "Noticias",
    keywords: [
      "noticias",
      "news",
      "actualidad",
      "breaking news",
      "politica",
      "politics",
      "economia",
      "economy",
      "internacional",
      "international"
    ],
    hashtags: [
      "noticias",
      "news",
      "actualidad",
      "politica",
      "economia",
      "breakingnews"
    ]
  },
  {
    id: "entretenimiento",
    name: "Entretenimiento",
    keywords: [
      "entretenimiento",
      "entertainment",
      "peliculas",
      "movies",
      "series",
      "television",
      "celebridades",
      "celebrities",
      "famosos",
      "humor"
    ],
    hashtags: [
      "entretenimiento",
      "entertainment",
      "peliculas",
      "movies",
      "series",
      "celebridades",
      "famosos"
    ]
  },
  {
    id: "educacion",
    name: "Educación",
    keywords: [
      "educacion",
      "education",
      "aprendizaje",
      "learning",
      "tutoriales",
      "tutorials",
      "estudio",
      "study",
      "matematicas",
      "mathematics",
      "idiomas",
      "languages"
    ],
    hashtags: [
      "educacion",
      "education",
      "aprendizaje",
      "learning",
      "tutoriales",
      "estudio"
    ]
  },
  {
    id: "ciencia",
    name: "Ciencia",
    keywords: [
      "ciencia",
      "science",
      "investigacion",
      "research",
      "fisica",
      "physics",
      "quimica",
      "chemistry",
      "biologia",
      "biology",
      "astronomia",
      "astronomy"
    ],
    hashtags: [
      "ciencia",
      "science",
      "investigacion",
      "fisica",
      "quimica",
      "biologia",
      "astronomia"
    ]
  },
  {
    id: "moda",
    name: "Moda",
    keywords: [
      "moda",
      "fashion",
      "ropa",
      "clothing",
      "outfits",
      "estilo",
      "style",
      "tendencias de moda",
      "maquillaje",
      "makeup"
    ],
    hashtags: [
      "moda",
      "fashion",
      "outfit",
      "outfits",
      "style",
      "makeup",
      "maquillaje"
    ]
  },
  {
    id: "cocina",
    name: "Cocina",
    keywords: [
      "cocina",
      "cooking",
      "recetas",
      "recipes",
      "gastronomia",
      "gastronomy",
      "comida",
      "food",
      "postres",
      "desserts",
      "reposteria",
      "baking"
    ],
    hashtags: [
      "cocina",
      "cooking",
      "recetas",
      "recipes",
      "comida",
      "food",
      "postres",
      "baking"
    ]
  },
  {
    id: "viajes",
    name: "Viajes",
    keywords: [
      "viajes",
      "travel",
      "turismo",
      "tourism",
      "destinos",
      "destinations",
      "aventura",
      "adventure",
      "vacaciones",
      "holidays"
    ],
    hashtags: [
      "viajes",
      "travel",
      "turismo",
      "destinos",
      "aventura",
      "vacaciones"
    ]
  },
  {
    id: "humor",
    name: "Humor",
    keywords: [
      "humor",
      "comedia",
      "comedy",
      "memes",
      "meme",
      "chistes",
      "jokes",
      "parodia",
      "parody",
      "gracioso",
      "funny"
    ],
    hashtags: [
      "humor",
      "comedia",
      "comedy",
      "memes",
      "meme",
      "chistes",
      "parodia",
      "funny"
    ]
  }
];

/**
 * Normaliza texto:
 * - Convierte a minúsculas.
 * - Elimina tildes.
 * - Elimina espacios al inicio y al final.
 */
function normalizeText(value) {
  if (typeof value !== "string") {
    return "";
  }

  return value
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .trim();
}

/**
 * Busca una categoría por su identificador.
 */
function getTopicById(topicId) {
  const normalizedId = normalizeText(topicId);

  return TOPICS.find(
    (topic) => topic.id === normalizedId
  ) || null;
}

/**
 * Valida y normaliza una lista de categorías.
 * Elimina categorías desconocidas y duplicadas.
 */
function normalizeTopicIds(topicIds) {
  if (!Array.isArray(topicIds)) {
    return [];
  }

  const validTopics = new Set(
    TOPICS.map((topic) => topic.id)
  );

  return [
    ...new Set(
      topicIds
        .filter((id) => typeof id === "string")
        .map(normalizeText)
        .filter((id) => validTopics.has(id))
    )
  ];
}

/**
 * Obtiene las palabras clave de una categoría.
 */
function getTopicKeywords(topicId) {
  const topic = getTopicById(topicId);

  return topic ? [...topic.keywords] : [];
}

/**
 * Obtiene los hashtags de una categoría.
 */
function getTopicHashtags(topicId) {
  const topic = getTopicById(topicId);

  return topic ? [...topic.hashtags] : [];
}

module.exports = {
  TOPICS,
  normalizeText,
  getTopicById,
  normalizeTopicIds,
  getTopicKeywords,
  getTopicHashtags
};
