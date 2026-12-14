# TrendVision Backend

API REST de TrendVision desarrollada con Node.js y Express. Su función es obtener videos de TikTok mediante Eulerstream, normalizar la información y generar recomendaciones personalizadas según las preferencias y el historial de interacciones de los usuarios.

---

## 1. Información general

**Nombre del proyecto:** TrendVision Backend

**Tecnologías utilizadas:**

| Tecnología | Función |
|---|---|
| Node.js | Entorno de ejecución |
| Express 5 | Framework para API REST |
| JavaScript | Lenguaje de programación |
| Axios | Solicitudes HTTP a Eulerstream |
| Dotenv | Gestión de variables de entorno |
| CORS | Control de acceso entre orígenes |
| Helmet | Protección mediante encabezados HTTP |
| Eulerstream API | Fuente externa de videos de TikTok |
| Render | Despliegue del backend |

### ¿Por qué utilizamos estas tecnologías?

| Tecnología | Alternativa considerada | ¿Por qué se seleccionó? | Beneficio para TrendVision |
|---|---|---|---|
| Node.js | Python o Java | Permite crear el backend con un modelo de ejecución ligero y una gran cantidad de paquetes para servicios web. | Facilita el desarrollo rápido de la API y mantiene una integración sencilla con el frontend Flutter. |
| Express 5 | Fastify o NestJS | Es maduro, flexible y tiene una sintaxis clara para definir rutas y middlewares. | Permite organizar la API REST sin agregar complejidad innecesaria al proyecto. |
| JavaScript | TypeScript | Es compatible directamente con el entorno Node.js y reduce la configuración inicial. | Permite desarrollar y mantener el backend con menos pasos de compilación. |
| Axios | API `fetch` de Node.js | Ofrece una interfaz sencilla para solicitudes HTTP y manejo centralizado de respuestas y errores. | Simplifica las consultas a Eulerstream y la normalización de sus respuestas. |
| Dotenv | Variables configuradas únicamente en el sistema | Permite separar la configuración local del código fuente mediante archivos de entorno. | Protege valores sensibles como la API Key y facilita cambiar la configuración entre entornos. |
| CORS | Bloqueo total o configuración manual de encabezados | Permite controlar qué clientes pueden realizar solicitudes al backend. | Facilita la integración de Flutter y otros futuros clientes. |
| Helmet | Configuración manual de encabezados HTTP | Automatiza la inclusión de encabezados de seguridad recomendados. | Reduce riesgos comunes sin necesidad de implementar cada protección manualmente. |
| Eulerstream API | API oficial de TikTok | Proporciona acceso a videos y comentarios mediante endpoints HTTP con una integración directa. | Permite obtener contenido y construir el motor de tendencias sin administrar una biblioteca de scraping. |
| Render | Railway, Heroku o servidor propio | Ofrece despliegue sencillo, HTTPS y facturación sin costo inicial para este proyecto académico. | Permite publicar y probar la API pública sin administrar la infraestructura de un servidor. |

**Arquitectura:** API REST.

**Base de datos:** No se utiliza una base de datos en esta primera versión. Las preferencias y el historial se reciben desde Flutter para calcular las recomendaciones, sin persistirlos en el backend.

---

## 2. URL del backend

El backend se encuentra desplegado públicamente en Render.

**URL base de producción:**

```text
https://trendvision-backend.onrender.com/api
```

**URL de comprobación del servidor:**

```text
https://trendvision-backend.onrender.com/api/health
```

El backend también puede ejecutarse localmente durante el desarrollo:

```text
http://localhost:3000/api
```

Para conectar un teléfono Android físico al backend local, se debe utilizar la dirección IP local de la computadora en lugar de `localhost`. Para conectar el emulador Android de Android Studio se puede utilizar `10.0.2.2`.

---

## 3. Estructura del proyecto

```text
backend/
│
├── src/
│   │
│   ├── config/
│   │   └── env.js
│   │
│   ├── controllers/
│   │   ├── eulerstream.controller.js
│   │   └── recommendation.controller.js
│   │
│   ├── middlewares/
│   │   └── error.middleware.js
│   │
│   ├── models/
│   │   ├── user-preferences.model.js
│   │   └── trend.model.js
│   │
│   ├── routes/
│   │   ├── eulerstream.routes.js
│   │   └── recommendation.routes.js
│   │
│   ├── services/
│   │   ├── eulerstream.service.js
│   │   ├── trend.service.js
│   │   └── recommendation.service.js
│   │
│   ├── utils/
│   │   └── video.mapper.js
│   │
│   └── app.js
│
├── .env
├── .env.example
├── .gitignore
├── package.json
├── package-lock.json
└── README.md
```

### Responsabilidad de cada módulo

**config/**
- `env.js`: carga y centraliza las variables de entorno.

**controllers/**
- `eulerstream.controller.js`: recibe las solicitudes relacionadas con videos y comentarios.
- `recommendation.controller.js`: recibe las preferencias y el historial, consulta los videos y ejecuta el motor de recomendaciones.

**middlewares/**
- `error.middleware.js`: gestiona los errores de la API.

**models/**
- `user-preferences.model.js`: define las 12 categorías y normaliza las preferencias.
- `trend.model.js`: normaliza los videos a la estructura utilizada por el motor de tendencias.

**routes/**
- `eulerstream.routes.js`: define las rutas para consultar videos y comentarios.
- `recommendation.routes.js`: define el endpoint de recomendaciones.

**services/**
- `eulerstream.service.js`: realiza las solicitudes a Eulerstream.
- `trend.service.js`: calcula las puntuaciones de tendencias.
- `recommendation.service.js`: calcula la afinidad histórica y las recomendaciones personalizadas.

**utils/**
- `video.mapper.js`: transforma los videos originales de Eulerstream a una estructura uniforme.

**app.js**
- Configura Express, CORS, Helmet y JSON.
- Registra las rutas.
- Inicia el servidor en el puerto configurado.

---

## 4. Instalación y ejecución local

### Requisitos

- Node.js
- npm
- Acceso a una API Key de Eulerstream.

### Instalación

Desde la carpeta `backend`:

```powershell
npm install
```

### Configuración de variables de entorno

Crear un archivo `.env` con las siguientes variables:

```env
PORT=3000
NODE_ENV=development

EULERSTREAM_BASE_URL=https://api.eulerstream.com
EULERSTREAM_API_KEY=TU_API_KEY

CORS_ORIGIN=*
```

**Importante:** La API Key es privada. Nunca debe subirse a GitHub ni colocarse dentro de la aplicación Flutter.

### Ejecutar en desarrollo

```powershell
npm run dev
```

### Ejecutar en producción

```powershell
npm start
```

### Scripts disponibles

| Comando | Función |
|---|---|
| `npm install` | Instala dependencias |
| `npm run dev` | Ejecuta el backend con Nodemon |
| `npm start` | Inicia el servidor |

---

## 5. Integración con Eulerstream

Eulerstream es la fuente externa utilizada para obtener información de TikTok.

El backend centraliza las solicitudes para evitar que Flutter tenga que manejar directamente la API Key.

### Operaciones utilizadas

| Operación | Endpoint de Eulerstream |
|---|---|
| Videos de usuario | `/tiktok/users/{unique_id}/videos` |
| Videos por hashtag | `/tiktok/tags/{hashtag}/videos` |
| Comentarios | `/tiktok/videos/{video_id}/comments` |

### Consideración del plan

El proyecto utiliza el plan Community de Eulerstream.

Por esta razón, la implementación utiliza la primera página de videos de usuario y hashtags, así como las consultas de comentarios contempladas en el plan.

No se implementa paginación adicional ni consultas de perfil básico o completo en el flujo de recomendaciones.

---

## 6. Endpoints disponibles

Todas las rutas utilizan el prefijo:

```text
/api
```

### 6.1. Comprobar el estado del servidor

**Método:** GET

```http
GET /api/health
```

URL completa:

```text
https://trendvision-backend.onrender.com/api/health
```

Permite comprobar que el backend está activo.

Respuesta:

```json
{
  "success": true,
  "status": "online",
  "service": "TrendVision Backend",
  "timestamp": "2026-12-11T19:13:14.697Z"
}
```

### 6.2. Obtener videos de un usuario

**Método:** GET

```http
GET /api/eulerstream/users/:uniqueId/videos
```

Ejemplo:

```text
GET /api/eulerstream/users/tv_asahi_news/videos
```

Permite obtener los videos publicados por un usuario de TikTok.

Parámetro:

| Parámetro | Descripción |
|---|---|
| `uniqueId` | Nombre de usuario de TikTok, sin necesidad de colocar `@` |

La respuesta contiene los videos normalizados mediante `video.mapper.js`.

### 6.3. Obtener videos por hashtag

**Método:** GET

```http
GET /api/eulerstream/hashtags/:hashtag/videos
```

Ejemplo:

```text
GET /api/eulerstream/hashtags/tecnologia/videos
```

Permite obtener videos relacionados con un hashtag.

Parámetro:

| Parámetro | Descripción |
|---|---|
| `hashtag` | Hashtag que se desea consultar |

### 6.4. Obtener comentarios de un video

**Método:** GET

```http
GET /api/eulerstream/videos/:videoId/comments
```

Ejemplo:

```text
GET /api/eulerstream/videos/123456789/comments
```

Permite consultar los comentarios asociados a un video de TikTok.

Parámetro:

| Parámetro | Descripción |
|---|---|
| `videoId` | Identificador del video |

### 6.5. Obtener recomendaciones personalizadas

**Método:** POST

```http
POST /api/recommendations
```

Este es el endpoint principal para la integración con Flutter.

Permite enviar la fuente de videos, las categorías seleccionadas por el usuario y su historial de interacciones.

El backend consulta Eulerstream, normaliza los videos, identifica las categorías y calcula las puntuaciones de recomendación.

**Headers:**

```http
Content-Type: application/json
```

**Ejemplo de solicitud:**

```json
{
  "source": {
    "type": "user",
    "uniqueId": "tv_asahi_news"
  },
  "selectedTopicIds": [
    "tecnologia",
    "noticias"
  ],
  "history": []
}
```

La fuente también puede ser un hashtag:

```json
{
  "source": {
    "type": "hashtag",
    "hashtag": "tecnologia"
  },
  "selectedTopicIds": [
    "tecnologia",
    "ciencia"
  ],
  "history": []
}
```

### Estructura de los parámetros

**source**

Define de dónde se obtendrán los videos.

Para consultar un usuario:

```json
{
  "type": "user",
  "uniqueId": "tv_asahi_news"
}
```

Para consultar un hashtag:

```json
{
  "type": "hashtag",
  "hashtag": "tecnologia"
}
```

**selectedTopicIds**

Arreglo con las categorías seleccionadas por el usuario.

Las categorías válidas son:

| ID | Categoría |
|---|---|
| `tecnologia` | Tecnología |
| `deportes` | Deportes |
| `musica` | Música |
| `videojuegos` | Videojuegos |
| `noticias` | Noticias |
| `entretenimiento` | Entretenimiento |
| `educacion` | Educación |
| `ciencia` | Ciencia |
| `moda` | Moda |
| `cocina` | Cocina |
| `viajes` | Viajes |
| `humor` | Humor |

Los identificadores deben enviarse en minúsculas y sin tildes.

El backend normaliza las categorías, elimina duplicados y descarta identificadores desconocidos.

**history**

Arreglo con las interacciones anteriores del usuario.

Cada elemento contiene:

- `videoId`: identificador del video.
- `interaction`: tipo de interacción.
- `video`: descripción y hashtags del contenido para identificar sus categorías.

Ejemplo:

```json
{
  "videoId": "123456789",
  "interaction": "save",
  "video": {
    "description": "Novedades sobre inteligencia artificial",
    "hashtags": [
      "tecnologia",
      "inteligenciaartificial"
    ]
  }
}
```

El historial puede estar vacío.

Se aceptan hasta 500 interacciones por solicitud.

**Tipos de interacciones contemplados:**

| Interacción | Peso |
|---|---:|
| `share` | +5 |
| `save` | +4 |
| `like` | +3 |
| `complete_watch` | +2 |
| `comment` | +2 |
| `partial_watch` | +1 |
| `fast_skip` | -2 |

El historial debe enviarse con la información mínima del contenido porque el backend no almacena los videos ni las interacciones.

### Respuesta del endpoint

La respuesta tiene la siguiente estructura general:

```json
{
  "success": true,
  "source": "Eulerstream",
  "data": {
    "source": {
      "type": "hashtag",
      "value": "tecnologia"
    },
    "total": 30,
    "selectedTopicIds": [
      "tecnologia",
      "noticias"
    ],
    "recommendations": [
      {
        "id": "7718044678976851218",
        "description": "Descripción del video...",
        "indicators": {
          "views": 100000,
          "likes": 5000,
          "comments": 200,
          "shares": 300,
          "saves": 100
        },
        "trendIndicators": {
          "relevance": 8.79,
          "interaction": 65.16,
          "popularity": 64.42,
          "freshness": 98.05,
          "score": 54.68
        },
        "recommendation": {
          "matchedTopics": [
            "tecnologia"
          ],
          "historyAffinity": 100,
          "score": 63.74
        }
      }
    ]
  }
}
```

**Nota:** Los valores del video son ilustrativos. La respuesta real contiene los campos del video normalizado y los datos recibidos desde Eulerstream.

---

## 7. Funcionamiento del algoritmo de recomendaciones

TrendVision utiliza un modelo híbrido que combina:

1. Preferencias explícitas del usuario.
2. Afinidad implícita obtenida de su historial.
3. Indicadores de tendencias de los videos.

### 7.1. Cálculo de tendencias

La puntuación general utiliza cuatro indicadores:

| Indicador | Peso |
|---|---:|
| Relevancia | 30 % |
| Interacción | 30 % |
| Popularidad | 20 % |
| Vigencia | 20 % |

Fórmula:

```text
Trend Score =
(Relevancia × 0.30) +
(Interacción × 0.30) +
(Popularidad × 0.20) +
(Vigencia × 0.20)
```

**Relevancia:** identifica coincidencias entre las palabras clave y hashtags del video con las categorías seleccionadas.

**Interacción:** considera likes, comentarios, compartidos y guardados, en relación con las visualizaciones.

**Popularidad:** utiliza una escala logarítmica relativa a las visualizaciones máximas del conjunto analizado.

**Vigencia:** utiliza una vida media de 168 horas para reducir progresivamente la puntuación de los videos antiguos.

### 7.2. Afinidad histórica

El motor analiza las interacciones anteriores y clasifica los videos del historial según sus descripciones y hashtags.

Cada interacción modifica la afinidad de las categorías correspondientes.

Las puntuaciones positivas se normalizan en una escala de 0 a 100.

### 7.3. Puntuación final

Cuando existe historial válido:

```text
Recommendation Score =
(Trend Score × 0.80) +
(History Affinity × 0.20)
```

Cuando no existe historial válido, se utiliza la puntuación de tendencia.

Finalmente, los videos se ordenan de mayor a menor puntuación de recomendación.

**Importante:** el algoritmo mide tendencias a partir de los indicadores disponibles en la consulta. No calcula crecimiento histórico real porque no se almacenan mediciones anteriores.

---

## 8. Normalización de videos

Los videos recibidos de Eulerstream pasan por dos procesos:

```text
Eulerstream
    ↓
video.mapper.js
    ↓
trend.model.js
    ↓
recommendation.service.js
    ↓
Respuesta REST
```

El mapper organiza la información original en campos uniformes, entre ellos:

- Identificador.
- Descripción.
- Fecha de publicación.
- Autor.
- Estadísticas.
- Información multimedia.
- Hashtags.
- Sonido.
- Metadatos.

Posteriormente, `trend.model.js` adapta la información a la estructura que necesita el motor de tendencias.

---

## 9. Conexión con Flutter

Flutter no debe comunicarse directamente con Eulerstream.

La comunicación se realiza mediante la API REST de TrendVision.

### Arquitectura de comunicación

```text
Aplicación Flutter
       |
       | HTTP / HTTPS
       |
       v
TrendVision Backend
       |
       | Axios
       |
       v
Eulerstream API
       |
       v
Videos de TikTok
       |
       v
Normalización y recomendaciones
       |
       v
Respuesta JSON
       |
       v
Flutter muestra los resultados
```

### URL base para Flutter

```dart
const String baseUrl =
    'https://trendvision-backend.onrender.com/api';
```

Esta es la dirección de producción.

### Ejemplo de conexión utilizando el paquete http

Si el proyecto utiliza el paquete `http`, se puede realizar la solicitud de la siguiente manera:

```dart
import 'dart:convert';
import 'package:http/http.dart' as http;

class RecommendationService {
  static const String baseUrl =
      'https://trendvision-backend.onrender.com/api';

  Future<Map<String, dynamic>> getRecommendations({
    required String sourceType,
    required String sourceValue,
    required List<String> selectedTopicIds,
    required List<Map<String, dynamic>> history,
  }) async {
    final uri = Uri.parse('$baseUrl/recommendations');

    final body = {
      'source': sourceType == 'user'
          ? {
              'type': 'user',
              'uniqueId': sourceValue,
            }
          : {
              'type': 'hashtag',
              'hashtag': sourceValue,
            },
      'selectedTopicIds': selectedTopicIds,
      'history': history,
    };

    final response = await http.post(
      uri,
      headers: {
        'Content-Type': 'application/json',
      },
      body: jsonEncode(body),
    );

    if (response.statusCode == 200) {
      return jsonDecode(response.body)
          as Map<String, dynamic>;
    }

    throw Exception(
      'Error al obtener recomendaciones: '
      '${response.statusCode} ${response.body}',
    );
  }
}
```

Este ejemplo es una referencia de integración; puede adaptarse a la arquitectura y al gestor de estado que utilice el proyecto Flutter.

### Ejemplo de uso

```dart
final service = RecommendationService();

final result = await service.getRecommendations(
  sourceType: 'user',
  sourceValue: 'tv_asahi_news',
  selectedTopicIds: [
    'tecnologia',
    'noticias',
  ],
  history: [],
);

final recommendations =
    result['data']['recommendations'];
```

### Consideraciones para Flutter

1. Utilizar siempre la URL pública HTTPS en la aplicación de producción.
2. No incluir la API Key de Eulerstream en Flutter.
3. Enviar los identificadores de las categorías definidos por el backend.
4. Mantener el historial localmente en el MVP.
5. Enviar descripción y hashtags de cada video junto con su interacción.
6. Gestionar estados de carga, errores y respuestas vacías.
7. No utilizar `localhost` cuando la aplicación se ejecute en un teléfono físico.

---

## 10. Despliegue en Render

El backend está desplegado en Render y conectado al repositorio de GitHub.

**Configuración del servicio:**

| Propiedad | Configuración |
|---|---|
| Nombre | `trendvision-backend` |
| Lenguaje | Node |
| Rama | `main` |
| Directorio raíz | `backend` |
| Build Command | `npm install` |
| Start Command | `npm start` |
| Plan actual | Free |
| Entorno | Production |

### Variables de entorno de Render

```env
NODE_ENV=production
EULERSTREAM_BASE_URL=https://api.eulerstream.com
EULERSTREAM_API_KEY=TU_API_KEY
CORS_ORIGIN=*
```

Render proporciona automáticamente la variable `PORT`.

### Despliegue automático

El servicio está conectado a GitHub.

Cuando se suben cambios a la rama configurada, Render puede ejecutar un nuevo despliegue automáticamente.

### Consideración del plan gratuito

Las instancias gratuitas pueden suspenderse después de un período de inactividad. La primera solicitud posterior puede tardar en responder.

---

## 11. Pruebas realizadas

Se realizaron pruebas locales y posteriormente pruebas contra el dominio público.

### Pruebas locales

| Prueba | Resultado |
|---|---|
| Videos por usuario | Correcto |
| Videos por hashtag | Correcto |
| Comentarios | Correcto |
| Recomendaciones sin historial | Correcto |
| Recomendaciones con historial | Correcto |
| Orden de puntuaciones | Correcto |

### Pruebas en Render

**Estado del servidor:**

```http
GET /api/health
```

Resultado:

```json
{
  "success": true,
  "status": "online",
  "service": "TrendVision Backend"
}
```

**Recomendaciones:**

```http
POST /api/recommendations
```

Prueba realizada con:

- Fuente: `tv_asahi_news`.
- Categorías: tecnología y noticias.
- Historial: vacío.

Resultado: 16 videos recibidos y procesados correctamente.

---

## 12. Consideraciones y limitaciones actuales

- No existe persistencia de usuarios, preferencias ni historial en una base de datos.
- Flutter es responsable de conservar las preferencias y el historial en esta versión.
- El backend no implementa autenticación de usuarios.
- La API Key de Eulerstream se mantiene exclusivamente en el servidor.
- Las consultas de videos utilizan la primera página disponible según el plan Community.
- No se implementa paginación adicional.
- No se almacenan snapshots históricos para medir crecimiento real de tendencias.
- El servicio gratuito de Render puede suspenderse por inactividad.
- La configuración actual de CORS utiliza `*`; puede restringirse posteriormente si se incorporan clientes web y controles de origen específicos.

---

## 13. Flujo de trabajo del equipo

El repositorio compartido de GitHub permite que los integrantes trabajen en sus respectivas partes del proyecto.

**Backend:**
- Integración con Eulerstream.
- Procesamiento y normalización de videos.
- Algoritmo de tendencias.
- Sistema de recomendaciones.
- Mantenimiento de la API REST.

**Frontend Flutter:**
- Interfaz de usuario.
- Preferencias de categorías.
- Visualización de videos.
- Navegación entre pantallas.
- Gestión de estado.
- Registro local de interacciones.
- Comunicación con el backend.

Antes de trabajar, descargar los últimos cambios:

```powershell
git pull origin main
```

Para subir cambios:

```powershell
git add .
git commit -m "Descripción de los cambios"
git push origin main
```

Se recomienda coordinar los cambios cuando ambos integrantes trabajen sobre la misma rama para evitar conflictos.

---

## 14. Estado del proyecto

**TrendVision Backend: implementado y desplegado.**

La API REST se encuentra disponible públicamente y sus funcionalidades principales han sido probadas.

El siguiente paso es integrar el backend con la aplicación Flutter/Dart para completar el flujo de preferencias, historial y recomendaciones personalizadas.

**URL de producción:**

https://trendvision-backend.onrender.com

**Repositorio:**

https://github.com/Arielpassw/TrendVision
