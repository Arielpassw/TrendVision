# TrendVision 📱

**Aplicación móvil para explorar, analizar y descubrir tendencias de TikTok mediante Flutter, Dart y un sistema de recomendaciones conectado a una API REST.**

<p align="center">
  <strong>Explora tendencias · Analiza contenido · Descubre recomendaciones</strong>
</p>

---

## 1. Descripción del proyecto

TrendVision es una aplicación móvil desarrollada con Flutter y Dart que permite explorar videos de TikTok y obtener recomendaciones de contenido de acuerdo con los intereses seleccionados por el usuario.

La aplicación se comunica con un backend desarrollado con Node.js y Express, que utiliza Eulerstream API como fuente de información de TikTok. El servidor procesa y normaliza los datos de los videos y calcula indicadores para identificar tendencias.

Además, TrendVision integra el acelerómetro del dispositivo móvil para permitir que el usuario inicie nuevas búsquedas mediante una agitación del teléfono.

El proyecto busca transformar los datos disponibles de los videos en información organizada que facilite el descubrimiento de contenido relevante.

## 2. Problema

La gran cantidad de contenido publicado diariamente en TikTok dificulta encontrar videos relacionados con intereses específicos e identificar cuáles presentan indicadores relevantes de tendencia.

TrendVision aborda este problema mediante búsquedas por hashtag o usuario, clasificación por categorías y un sistema de puntuación que organiza los resultados según diferentes indicadores.

## 3. Objetivos

### Objetivo general

Desarrollar una aplicación móvil que permita explorar y analizar tendencias de TikTok mediante el consumo de servicios web, el procesamiento de información y la integración de sensores del dispositivo.

### Objetivos específicos

- Integrar Flutter con un backend REST desarrollado en Node.js.
- Consultar información de TikTok mediante Eulerstream API.
- Permitir búsquedas por hashtag y usuario.
- Clasificar contenido según categorías de interés.
- Calcular indicadores de tendencias y puntuaciones de recomendación.
- Mostrar información de videos, creadores, estadísticas y miniaturas.
- Integrar el acelerómetro para activar búsquedas mediante movimientos del teléfono.
- Facilitar la apertura de videos mediante enlaces de TikTok.
- Gestionar estados de carga y errores de conexión.
- Generar una APK instalable para Android.

## 4. Propuesta de valor e innovación

TrendVision combina tres elementos principales:

1. **Exploración de contenido:** permite consultar videos mediante hashtags o nombres de usuario.
2. **Análisis de tendencias:** organiza los resultados utilizando indicadores de relevancia, interacción, popularidad y vigencia.
3. **Interacción mediante sensores:** utiliza el acelerómetro para iniciar búsquedas al agitar el dispositivo.

La propuesta consiste en ofrecer una experiencia que no se limite a mostrar videos, sino que también presente información procesada para facilitar el descubrimiento de contenido.

## 5. Integrantes y aportes

Proyecto desarrollado por:

| Integrante | Participación |
|---|---|
| Emilia Tana | Análisis, desarrollo e integración de TrendVision. |
| Ariel Arias | Análisis, desarrollo e integración de TrendVision. |

Ambos integrantes participan en el desarrollo del proyecto, la integración de sus componentes y la preparación de los entregables.

## 6. Funcionalidades

### 6.1. Explorar

La pantalla Explorar permite:

- Buscar videos por hashtag.
- Buscar videos por usuario.
- Seleccionar categorías de interés.
- Consultar recomendaciones obtenidas desde el backend.
- Visualizar miniaturas y datos del creador.
- Consultar descripciones y hashtags.
- Visualizar estadísticas de interacción.
- Consultar puntuaciones e indicadores de tendencias.
- Abrir videos mediante enlaces externos de TikTok.
- Iniciar nuevas búsquedas mediante la agitación del dispositivo.

### 6.2. Tendencias

La pantalla Tendencias presenta los videos disponibles ordenados según su puntuación de tendencia.

Permite consultar los resultados y comparar los indicadores calculados por el backend.

### 6.3. Mi perfil

La pantalla Mi perfil presenta información general de la aplicación y actividad asociada a las recomendaciones disponibles.

**Consideración:** en esta versión, la información del perfil es principalmente local y no corresponde a una cuenta autenticada. Tampoco existe persistencia de un historial completo de búsquedas.

### 6.4. Categorías disponibles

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

## 7. Sistema de recomendaciones

El backend procesa los datos obtenidos desde Eulerstream y calcula indicadores para organizar los videos.

### 7.1. Indicadores de tendencias

La puntuación de tendencia considera cuatro componentes:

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

### 7.2. Puntuación de recomendación

Cuando existe un historial válido, el backend considera la afinidad con ese historial:

```text
Recommendation Score =
(Trend Score × 0.80) +
(History Affinity × 0.20)
```

Cuando no existe historial válido, se utiliza la puntuación de tendencia.

**Limitación:** el backend admite información de historial en las solicitudes, pero la aplicación todavía no implementa la persistencia completa de las interacciones del usuario.

## 8. Arquitectura del sistema

TrendVision utiliza una arquitectura cliente-servidor:

```text
┌─────────────────────────────────┐
│       Aplicación Flutter        │
│                                 │
│  ├── Pantalla Explorar          │
│  ├── Pantalla Tendencias        │
│  ├── Pantalla Mi perfil         │
│  ├── Modelos                    │
│  ├── Provider                   │
│  ├── Servicios HTTP             │
│  └── Servicio de movimiento    │
└────────────────┬────────────────┘
                 │
                 │ HTTPS / JSON
                 ▼
┌─────────────────────────────────┐
│       TrendVision Backend       │
│                                 │
│  ├── Rutas                      │
│  ├── Controladores              │
│  ├── Modelos                    │
│  ├── Servicios                  │
│  └── Motor de recomendaciones  │
└────────────────┬────────────────┘
                 │
                 │ Solicitudes HTTP
                 ▼
┌─────────────────────────────────┐
│         Eulerstream API         │
│                                 │
│  ├── Información de TikTok      │
│  ├── Videos                     │
│  ├── Hashtags                   │
│  └── Comentarios                │
└─────────────────────────────────┘
```

Flutter consume exclusivamente el backend de TrendVision. Las credenciales de Eulerstream se configuran en el servidor y no deben incluirse en la aplicación móvil.

## 9. Tecnologías utilizadas

### Aplicación móvil

| Tecnología | Uso |
|---|---|
| Flutter | Desarrollo de la aplicación móvil |
| Dart | Lenguaje de programación |
| Provider | Gestión del estado |
| HTTP | Comunicación con el backend |
| Sensors Plus | Acceso al acelerómetro |
| URL Launcher | Apertura de enlaces externos |
| Material Design | Componentes de interfaz |

### Backend

| Tecnología | Uso |
|---|---|
| Node.js | Entorno de ejecución |
| Express | Framework para API REST |
| JavaScript | Lenguaje de programación |
| Axios | Solicitudes HTTP |
| Dotenv | Variables de entorno |
| Helmet | Encabezados de seguridad |
| CORS | Configuración de acceso |
| Eulerstream API | Fuente de información de TikTok |
| Render | Despliegue del servidor |

## 10. Estructura del repositorio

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
│   ├── .env.example
│   ├── package.json
│   └── README.md
│
├── lib/
│   ├── main.dart
│   ├── models/
│   ├── providers/
│   ├── screens/
│   │   ├── explore_screen.dart
│   │   ├── trends_screen.dart
│   │   ├── profile_screen.dart
│   │   └── main_navigation.dart
│   ├── services/
│   │   ├── motion_service.dart
│   │   └── recommendation_service.dart
│   └── theme/
│       └── app_colors.dart
│
├── web/
├── pubspec.yaml
├── pubspec.lock
├── analysis_options.yaml
└── README.md
```

La estructura representa la organización principal del proyecto. Para consultar los archivos y componentes actualizados, revisar las carpetas directamente en el repositorio.

## 11. Instalación y ejecución

### Requisitos

- Flutter SDK.
- Dart SDK.
- Android Studio o Visual Studio Code.
- Android SDK.
- Node.js y npm para ejecutar el backend localmente.

### 11.1. Clonar el repositorio

```powershell
git clone https://github.com/Arielpassw/TrendVision.git

cd TrendVision
```

### 11.2. Instalar dependencias de Flutter

```powershell
flutter pub get
```

### 11.3. Ejecutar la aplicación

```powershell
flutter run
```

Para comprobar los dispositivos disponibles:

```powershell
flutter devices
```

### 11.4. Ejecutar el backend localmente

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

Iniciar el servidor:

```powershell
npm run dev
```

O ejecutar:

```powershell
npm start
```

**Importante:** las credenciales deben mantenerse fuera del repositorio. Si Flutter se ejecuta en un teléfono físico y el backend está en una computadora, se debe utilizar una dirección accesible desde el dispositivo en lugar de `localhost`.

## 12. Backend desplegado

El backend de TrendVision está desplegado en Render.

**URL base:**

https://trendvision-backend.onrender.com/api

**Comprobación del estado del servidor:**

https://trendvision-backend.onrender.com/api/health

### Endpoints principales

| Método | Endpoint | Descripción |
|---|---|---|
| GET | `/api/health` | Comprobar el estado del servidor |
| GET | `/api/eulerstream/users/:uniqueId/videos` | Consultar videos de un usuario |
| GET | `/api/eulerstream/hashtags/:hashtag/videos` | Consultar videos por hashtag |
| GET | `/api/eulerstream/videos/:videoId/comments` | Consultar comentarios |
| POST | `/api/recommendations` | Generar recomendaciones |

### Ejemplo de solicitud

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

La respuesta contiene información normalizada de los videos, indicadores y puntuaciones calculadas por el backend.

## 13. APK para Android

La APK de producción ya fue generada.

El archivo de compilación de Flutter se encuentra normalmente en:

```text
build/app/outputs/flutter-apk/app-release.apk
```

Para generar nuevamente la versión de producción:

```powershell
flutter clean
flutter pub get
flutter build apk --release
```

Para instalarla mediante ADB en un dispositivo conectado:

```powershell
adb install -r build/app/outputs/flutter-apk/app-release.apk
```

## 13.1. Descarga de la aplicación

[Descargar TrendVision v1.0.0 para Android](https://github.com/Arielpassw/TrendVision/releases/download/v1.0.0/app-release.apk)

## 14. Validación del proyecto

La APK se publicará en la sección de Releases del repositorio:

**[Descargar TrendVision para Android](https://github.com/Arielpassw/TrendVision/releases)**

> Publicar una versión en GitHub Releases permite que el docente descargue el instalador sin necesidad de compilar el proyecto.

## 14. Evidencias de funcionamiento

Capturas y video de la aplicación ejecutándose en un dispositivo Android. Las evidencias se muestran en tarjetas con marco y esquinas redondeadas.

<table>
  <tr>
    <td align="center" valign="top" style="border: 1px solid #d0d7de; border-radius: 16px; padding: 14px;">
      <strong>🔎 Pantalla Explorar</strong><br><br>
      <img src="docs/evidences/explorar.png" alt="Pantalla Explorar" width="260" style="border: 1px solid #d0d7de; border-radius: 12px;">
    </td>
    <td align="center" valign="top" style="border: 1px solid #d0d7de; border-radius: 16px; padding: 14px;">
      <strong>📋 Resultados de búsqueda</strong><br><br>
      <img src="docs/evidences/resultados.png" alt="Resultados de búsqueda" width="260" style="border: 1px solid #d0d7de; border-radius: 12px;">
    </td>
  </tr>
  <tr>
    <td align="center" valign="top" style="border: 1px solid #d0d7de; border-radius: 16px; padding: 14px;">
      <strong>📈 Pantalla Tendencias</strong><br><br>
      <img src="docs/evidences/tendencias.png" alt="Pantalla Tendencias" width="260" style="border: 1px solid #d0d7de; border-radius: 12px;">
    </td>
    <td align="center" valign="top" style="border: 1px solid #d0d7de; border-radius: 16px; padding: 14px;">
      <strong>👤 Pantalla Mi perfil</strong><br><br>
      <img src="docs/evidences/perfil.png" alt="Pantalla Mi perfil" width="260" style="border: 1px solid #d0d7de; border-radius: 12px;">
    </td>
  </tr>
  <tr>
    <td colspan="2" align="center" style="border: 1px solid #d0d7de; border-radius: 16px; padding: 16px;">
      <strong>📱 Integración del acelerómetro</strong><br><br>
      <video src="docs/evidences/acelerometro.mp4" controls width="560" style="max-width: 100%; border: 1px solid #d0d7de; border-radius: 12px;">
        Tu visor no permite reproducir el video. Puedes <a href="docs/evidences/acelerometro.mp4">abrirlo aquí</a>.
      </video>
    </td>
  </tr>
</table>


## 15. Pruebas y validación


Durante el desarrollo se utilizan los siguientes comandos:

### Análisis estático

```powershell
flutter analyze
```

En la última revisión realizada se obtuvo el siguiente resultado:

- Sin errores de análisis.
- Seis mensajes informativos relacionados con la deprecación de `package:flutter/material.dart` en la versión de Flutter utilizada.

Estos mensajes no representan errores de compilación.

### Pruebas automatizadas

```powershell
flutter test
```

La ejecución de pruebas automatizadas debe documentarse cuando existan pruebas implementadas en el proyecto.

### Validación en dispositivo físico

Se debe comprobar:

- Inicio correcto de la aplicación.
- Navegación entre las tres pantallas.
- Búsquedas por hashtag y usuario.
- Recepción y presentación de recomendaciones.
- Estados de carga y errores de conexión.
- Apertura de enlaces de TikTok.
- Detección de movimientos mediante el acelerómetro.
- Instalación y ejecución de la APK.


## 16. Consideraciones y limitaciones
Los resultados de estas comprobaciones deben respaldarse con evidencias reales.

## 17. Decisiones técnicas

| Decisión | Justificación |
|---|---|
| Flutter y Dart | Permiten desarrollar la aplicación móvil con una estructura organizada. |
| Backend independiente | Separa la interfaz móvil del procesamiento de información y de las credenciales externas. |
| Eulerstream API | Proporciona la fuente de información utilizada para consultar contenido de TikTok. |
| Provider | Permite administrar el estado de las recomendaciones y actualizar la interfaz. |
| Sensors Plus | Permite acceder al acelerómetro del dispositivo. |
| Render | Permite mantener el backend desplegado y accesible mediante HTTPS. |
| Motor de puntuación | Organiza los resultados mediante indicadores ponderados. |

## 18. Uso de inteligencia artificial

Se utilizó inteligencia artificial generativa como herramienta de apoyo durante el desarrollo del proyecto, principalmente para:

- Resolver dudas técnicas sobre Flutter y Dart.
- Apoyar la organización de la arquitectura del frontend.
- Revisar y corregir errores de implementación.
- Orientar la integración entre Flutter y el backend.
- Apoyar la documentación técnica y la elaboración del README.

La implementación, integración, revisión y validación del proyecto forman parte del trabajo de sus integrantes.

## 19. Limitaciones actuales

- La disponibilidad de videos, miniaturas, estadísticas y perfiles depende de Eulerstream.
- Algunos videos pueden dejar de estar disponibles o tener restricciones de acceso.
- El backend no utiliza una base de datos en esta versión.
- El historial de interacciones no se persiste actualmente.
- La información del perfil no corresponde a una cuenta autenticada.
- La integración GPS no está implementada.
- Las recomendaciones requieren conexión a Internet.
- Las puntuaciones representan indicadores calculados con los datos disponibles en cada consulta y no mediciones históricas de crecimiento real.
- El backend desplegado puede tardar en responder después de períodos de inactividad.


## 20. Mejoras futuras


- Implementar persistencia local del historial de interacciones.
- Personalizar las recomendaciones según el comportamiento del usuario.
- Incorporar autenticación y perfiles dinámicos.
- Evaluar la integración de GPS si la fuente de contenido proporciona información geográfica suficiente.
- Incorporar pruebas automatizadas para modelos, servicios y componentes.
- Mejorar el seguimiento de tendencias a lo largo del tiempo.
- Ampliar las herramientas de análisis y visualización.


## 20. Video de demostración

El proyecto contará con un video de demostración de entre 3 y 5 minutos que mostrará:

- El problema y la propuesta de valor de TrendVision.
- La ejecución de la aplicación en un dispositivo Android real.
- Las tres pantallas principales.
- Una búsqueda y sus resultados.
- El funcionamiento del sistema de recomendaciones.
- La integración del acelerómetro.
- El tratamiento de un error.
- La participación de cada integrante.

**Enlace al video:** pendiente de publicación.

## 21. Información del proyecto

**Nombre:** TrendVision  
**Tipo:** Proyecto académico de desarrollo de aplicaciones móviles.  
**Integrantes:** Emilia Tana y Ariel Arias.

**Repositorio GitHub:**

https://github.com/Arielpassw/TrendVision

**Backend:**

https://trendvision-backend.onrender.com/api

**Tecnologías principales:** Flutter, Dart, Node.js, Express y Eulerstream API.

---

*La documentación describe el estado de desarrollo del proyecto y podrá actualizarse conforme se incorporen nuevas funcionalidades.*

*TrendVision es un proyecto académico en evolución. Esta documentación describe sus funcionalidades, arquitectura, tecnologías y limitaciones correspondientes a la versión desarrollada.*

