# TrendVision 📱

**Aplicación móvil para explorar, analizar y descubrir tendencias de TikTok mediante Flutter, Dart y un sistema de recomendaciones conectado a una API REST.**

<p align="center">
  <strong>Explora tendencias · Analiza contenido · Descubre recomendaciones</strong>
</p>

## 1. Descripción del proyecto

TrendVision es una aplicación móvil desarrollada con Flutter y Dart que permite consultar videos de TikTok y obtener recomendaciones de contenido según los intereses seleccionados por el usuario.

La aplicación utiliza un backend desarrollado con Node.js y Express, que se conecta con Eulerstream API para obtener información de TikTok, normalizar los videos y calcular indicadores de tendencias.

Además, integra el acelerómetro del dispositivo para permitir que el usuario genere nuevas búsquedas mediante un movimiento de agitación del teléfono.

TrendVision busca transformar los datos disponibles de los videos en recomendaciones organizadas según su relevancia, interacción, popularidad y vigencia.

## 2. Objetivos

### Objetivo general

Desarrollar una aplicación móvil que permita explorar y analizar tendencias de TikTok mediante el consumo de servicios web, el procesamiento de información y la integración de sensores del dispositivo.

### Objetivos específicos

- Integrar Flutter con un backend REST desarrollado en Node.js.
- Consultar videos de TikTok mediante Eulerstream API.
- Permitir búsquedas por usuario y hashtag.
- Clasificar contenido según categorías de interés.
- Calcular indicadores de tendencias y puntuaciones de recomendación.
- Mostrar información de videos, creadores, estadísticas y miniaturas.
- Integrar el acelerómetro para activar búsquedas mediante movimientos del teléfono.
- Facilitar la apertura de los videos recomendados mediante enlaces de TikTok.
- Gestionar estados de carga y errores de conexión.
- Generar una APK para dispositivos Android.

## 3. Funcionalidades implementadas

### 3.1. Exploración de contenido

La pantalla principal permite realizar búsquedas utilizando dos modalidades:

- **Por hashtag:** consulta videos relacionados con una etiqueta.
- **Por usuario:** consulta videos publicados por una cuenta de TikTok.

### 3.2. Selección de categorías

El usuario puede seleccionar una o varias categorías para orientar las recomendaciones.

Categorías disponibles:

| Categoría | Identificador |
|---|---|
| Tecnología | `tecnologia` |
| Deportes | `deportes` |
| Música | `musica` |
| Videojuegos | `videojuegos` |
| Noticias | `noticias` |
| Entretenimiento | `entretenimiento` |
| Educación | `educacion` |
| Ciencia | `ciencia` |
| Moda | `moda` |
| Cocina | `cocina` |
| Viajes | `viajes` |
| Humor | `humor` |

### 3.3. Tarjetas de recomendaciones

Los resultados se presentan mediante tarjetas que muestran:

- Miniatura del video.
- Nombre y usuario del creador.
- Imagen de perfil del creador, cuando está disponible.
- Estado de verificación, cuando corresponde.
- Descripción del video.
- Hashtags relacionados.
- Visualizaciones, likes, comentarios, compartidos y guardados.
- Puntuación de tendencia.
- Puntuación de recomendación.
- Indicadores de relevancia, interacción, popularidad y vigencia.
- Categorías relacionadas.
- Fecha de publicación y duración, cuando están disponibles.

### 3.4. Apertura de videos de TikTok

Las tarjetas incorporan un botón para abrir el video correspondiente mediante un enlace público construido con el identificador del video y el nombre del usuario.

La apertura depende de que el contenido continúe disponible y sea accesible públicamente.

### 3.5. Integración del acelerómetro

TrendVision utiliza el acelerómetro mediante el paquete `sensors_plus`.

Al detectar una agitación del dispositivo, la aplicación puede iniciar una nueva búsqueda utilizando la fuente y las categorías seleccionadas.

Esta funcionalidad permite interactuar con las recomendaciones sin depender exclusivamente del botón de búsqueda.

## 4. Sistema de recomendaciones

El backend procesa la información recibida desde Eulerstream y calcula indicadores para organizar los videos.

### Indicadores de tendencias

La puntuación general de tendencia considera cuatro componentes:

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

### Puntuación de recomendación

El backend también contempla la afinidad con el historial de interacciones.

Cuando existe historial válido:

```text
Recommendation Score =
(Trend Score × 0.80) +
(History Affinity × 0.20)
```

Cuando no existe historial válido, se utiliza la puntuación de tendencia.

**Nota:** el backend admite información de historial en las solicitudes, pero la persistencia y el registro de interacciones desde la aplicación móvil todavía son aspectos pendientes de desarrollo.

## 5. Arquitectura del sistema

TrendVision utiliza una arquitectura cliente-servidor.

```text
┌──────────────────────────────┐
│       Aplicación Flutter     │
│                              │
│  Interfaz de usuario         │
│  Modelos                     │
│  Provider                    │
│  Servicios HTTP              │
│  Acelerómetro                │
└──────────────┬───────────────┘
               │
               │ HTTPS / JSON
               ▼
┌──────────────────────────────┐
│      TrendVision Backend     │
│                              │
│  Node.js                     │
│  Express                     │
│  Controladores               │
│  Modelos                     │
│  Servicios                   │
│  Motor de recomendaciones   │
└──────────────┬───────────────┘
               │
               │ Axios
               ▼
┌──────────────────────────────┐
│        Eulerstream API       │
│                              │
│  Información de TikTok       │
│  Videos                      │
│  Hashtags                    │
│  Comentarios                 │
└──────────────────────────────┘
```

Flutter se comunica exclusivamente con el backend de TrendVision. Las credenciales de Eulerstream se mantienen en el entorno del servidor y no deben incluirse en la aplicación móvil.

## 6. Tecnologías utilizadas

### Aplicación móvil

| Tecnología | Función |
|---|---|
| Flutter | Desarrollo de la interfaz móvil |
| Dart | Lenguaje de programación |
| Provider | Gestión del estado |
| HTTP | Comunicación con el backend |
| Sensors Plus | Lectura del acelerómetro |
| URL Launcher | Apertura de enlaces externos |
| Material Design | Componentes visuales |

### Backend

| Tecnología | Función |
|---|---|
| Node.js | Entorno de ejecución |
| Express 5 | Framework REST |
| JavaScript | Lenguaje de programación |
| Axios | Solicitudes HTTP |
| Dotenv | Variables de entorno |
| Helmet | Encabezados de seguridad |
| CORS | Configuración de acceso |
| Eulerstream API | Fuente de información de TikTok |
| Render | Despliegue del servidor |

## 7. Estructura del repositorio

```text
TrendVision/
│
├── android/
│   └── Configuración nativa de Android
│
├── backend/
│   ├── src/
│   │   ├── config/
│   │   ├── controllers/
│   │   ├── middlewares/
│   │   ├── models/
│   │   ├── routes/
│   │   ├── services/
│   │   ├── utils/
│   │   └── app.js
│   │
│   ├── .env.example
│   ├── package.json
│   ├── package-lock.json
│   └── README.md
│
├── lib/
│   ├── main.dart
│   ├── models/
│   │   └── recommendation.dart
│   ├── providers/
│   │   └── recommendation_provider.dart
│   ├── screens/
│   │   └── explore_screen.dart
│   └── services/
│       ├── motion_service.dart
│       └── recommendation_service.dart
│
├── web/
│
├── pubspec.yaml
├── pubspec.lock
├── analysis_options.yaml
└── README.md
```

### Organización del frontend

- `models/`: modelos para representar los videos, autores, estadísticas y puntuaciones.
- `providers/`: administración del estado y de las recomendaciones.
- `screens/`: pantallas y componentes principales de la interfaz.
- `services/`: comunicación HTTP con el backend y lectura de sensores.
- `main.dart`: punto de entrada y configuración de la aplicación.

### Organización del backend

El backend mantiene separadas las responsabilidades de rutas, controladores, modelos, servicios y utilidades.

Para conocer sus endpoints, estructura interna y configuración detallada, consulta [`backend/README.md`](backend/README.md).

## 8. Instalación y ejecución

### Requisitos previos

- Flutter SDK compatible con la versión de Dart especificada en `pubspec.yaml`.
- Dart SDK.
- Android Studio o Visual Studio Code.
- Android SDK.
- Node.js y npm, si se desea ejecutar el backend localmente.
- Acceso a Eulerstream API para configurar una instancia propia del backend.

### 8.1. Clonar el repositorio

```powershell
git clone https://github.com/Arielpassw/TrendVision.git

cd TrendVision
```

### 8.2. Instalar dependencias de Flutter

Desde la raíz del proyecto:

```powershell
flutter pub get
```

### 8.3. Ejecutar la aplicación

```powershell
flutter run
```

Para ejecutar en un dispositivo Android conectado, verifica primero que Flutter lo reconozca:

```powershell
flutter devices
```

### 8.4. Ejecutar el backend localmente

Ingresar a la carpeta:

```powershell
cd backend
```

Instalar dependencias:

```powershell
npm install
```

Crear el archivo `.env` a partir de `.env.example` y configurar las variables necesarias:

```env
PORT=3000
NODE_ENV=development

EULERSTREAM_BASE_URL=https://api.eulerstream.com
EULERSTREAM_API_KEY=TU_API_KEY

CORS_ORIGIN=*
```

Iniciar en modo desarrollo:

```powershell
npm run dev
```

O iniciar el servidor:

```powershell
npm start
```

**Importante:** si Flutter se ejecuta en un teléfono físico y el backend está en tu computadora, utiliza la dirección IP local de la computadora en lugar de `localhost`. Para producción, utiliza la URL HTTPS del backend desplegado.

## 9. Backend desplegado

TrendVision cuenta con un backend desplegado en Render.

**URL base:**

```text
https://trendvision-backend.onrender.com/api
```

**Comprobación de estado:**

[https://trendvision-backend.onrender.com/api/health](https://trendvision-backend.onrender.com/api/health)

El endpoint de salud permite verificar si el servidor se encuentra disponible.

### Endpoints principales

| Método | Endpoint | Función |
|---|---|---|
| GET | `/api/health` | Comprobar estado del servidor |
| GET | `/api/eulerstream/users/:uniqueId/videos` | Consultar videos de un usuario |
| GET | `/api/eulerstream/hashtags/:hashtag/videos` | Consultar videos por hashtag |
| GET | `/api/eulerstream/videos/:videoId/comments` | Consultar comentarios |
| POST | `/api/recommendations` | Generar recomendaciones |

### Ejemplo de solicitud de recomendaciones

```json
{
  "source": {
    "type": "hashtag",
    "hashtag": "tecnologia"
  },
  "selectedTopicIds": [
    "tecnologia",
    "noticias"
  ],
  "history": []
}
```

La respuesta contiene los videos normalizados, sus indicadores y las puntuaciones calculadas por el motor de recomendaciones.

## 10. Generación de APK

Para generar una versión de producción de la aplicación Android:

```powershell
flutter clean
flutter pub get
flutter build apk --release
```

El archivo generado se encuentra en:

```text
build/app/outputs/flutter-apk/app-release.apk
```

Para instalarlo en un dispositivo conectado mediante ADB:

```powershell
adb install -r build/app/outputs/flutter-apk/app-release.apk
```

También puedes transferir el APK al teléfono e instalarlo manualmente, según la configuración de seguridad del dispositivo.

## 11. Descarga de la aplicación

[Descargar TrendVision v1.0.0 para Android](https://github.com/Arielpassw/TrendVision/releases/download/v1.0.0/app-release.apk)

## 12. Validación del proyecto

Durante el desarrollo se utilizan los siguientes comandos:

### Análisis estático

```powershell
flutter analyze
```

Permite identificar errores, problemas de estilo y avisos del código Dart.

### Pruebas automatizadas

```powershell
flutter test
```

Este comando requiere que el proyecto tenga pruebas creadas dentro de la carpeta `test/`.

### Ejecución

```powershell
flutter run
```

Permite validar la interfaz, la conexión con el backend y el comportamiento del acelerómetro en un dispositivo compatible.

## 13. Consideraciones y limitaciones

- La disponibilidad de videos, miniaturas, estadísticas y perfiles depende de los datos proporcionados por Eulerstream.
- Los videos pueden dejar de estar disponibles o tener restricciones de acceso en TikTok.
- El backend no utiliza una base de datos en esta versión.
- El historial de interacciones no se persiste actualmente.
- La integración GPS está pendiente y no forma parte de las funcionalidades implementadas en esta versión.
- La primera solicitud al backend desplegado en el plan gratuito de Render puede tardar después de un período de inactividad.
- La aplicación requiere conexión a Internet para consultar recomendaciones.
- Las puntuaciones representan indicadores calculados con los datos disponibles en cada consulta; no constituyen mediciones de crecimiento histórico real.

## 14. Mejoras futuras

- Integrar GPS para explorar contenido según la ubicación, cuando exista información geográfica suficiente.
- Implementar persistencia local del historial de interacciones.
- Personalizar las recomendaciones a partir del comportamiento del usuario.
- Incorporar nuevas pantallas para preferencias y seguimiento de tendencias.
- Mejorar la experiencia de visualización del contenido audiovisual.
- Añadir pruebas automatizadas para modelos, servicios y componentes de interfaz.
- Incorporar documentación visual y evidencias de funcionamiento.

## 15. Autoría

**TrendVision**  
Proyecto académico de desarrollo de aplicaciones móviles.

**Repositorio:** [https://github.com/Arielpassw/TrendVision](https://github.com/Arielpassw/TrendVision)

**Tecnologías principales:** Flutter, Dart, Node.js, Express y Eulerstream API.

---

*La documentación describe el estado de desarrollo del proyecto y podrá actualizarse conforme se incorporen nuevas funcionalidades.*
