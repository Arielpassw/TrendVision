# TrendVision 📱

**Aplicación móvil de exploración, análisis y descubrimiento de tendencias de TikTok desarrollada con Flutter y Dart.**

## 1. Descripción del proyecto

TrendVision es una aplicación móvil que busca ofrecer una experiencia de exploración de contenido digital inspirada en plataformas de videos cortos como TikTok.

El proyecto tiene como finalidad integrar el consumo de APIs externas con los sensores y capacidades de los dispositivos móviles, permitiendo consultar videos, explorar tendencias y generar recomendaciones personalizadas a partir de la información obtenida.

Para obtener información del contenido se plantea utilizar **Eulerstream API**, un servicio que permite acceder a diferentes datos relacionados con TikTok.

Además, se incorporarán funcionalidades que aprovechen los recursos del dispositivo, como el GPS y el acelerómetro, para ofrecer una experiencia de interacción más dinámica.

## 2. Objetivo general

Diseñar y desarrollar una aplicación móvil utilizando Flutter y Dart que permita explorar contenido de TikTok, analizar tendencias y generar recomendaciones mediante el consumo de una API externa y la integración de sensores del dispositivo.

## 3. Objetivos específicos

- Integrar Eulerstream API para consultar información de videos, perfiles y tendencias de TikTok.
- Desarrollar una interfaz moderna e intuitiva inspirada en aplicaciones de videos cortos.
- Implementar navegación entre diferentes pantallas.
- Utilizar el GPS para identificar la ubicación del usuario y explorar tendencias relacionadas con su zona, cuando los datos disponibles lo permitan.
- Incorporar el acelerómetro para detectar movimientos del dispositivo y activar la búsqueda de nuevas tendencias.
- Implementar un sistema de clasificación y recomendación de contenido según los intereses del usuario.
- Gestionar estados de carga, errores de conexión, permisos y respuestas inválidas de la API.
- Generar una versión APK para su instalación y validación en un dispositivo Android físico.

## 4. Funcionalidades planificadas

### 4.1. Inicio – Exploración de videos
- Visualización de videos obtenidos mediante Eulerstream.
- Navegación vertical entre contenidos.
- Consulta de información de los videos.
- Exploración de contenido popular.

### 4.2. Tendencias – Análisis de contenido
- Consulta de hashtags y tendencias.
- Clasificación de contenido por categorías.
- Análisis de información disponible de los videos.
- Generación de recomendaciones según los intereses del usuario.

### 4.3. Cerca de mí – Exploración geográfica
- Solicitud de permisos de ubicación.
- Obtención de coordenadas mediante GPS.
- Exploración de tendencias relacionadas con la ubicación, si la API proporciona información geográfica suficiente.
- Gestión de permisos de ubicación denegados.

### 4.4. Perfil – Preferencias del usuario
- Visualización de información del perfil.
- Selección de categorías de interés.
- Gestión de contenido favorito.
- Personalización de las recomendaciones.

## 5. Integración de sensores y capacidades del dispositivo

| Tecnología | Funcionalidad prevista |
|---|---|
| GPS | Identificar la ubicación del usuario y facilitar la exploración geográfica. |
| Acelerómetro | Detectar el movimiento del dispositivo para descubrir nuevas tendencias. |
| Cámara (opcional) | Capturar una fotografía para personalizar el perfil. |

Una de las funcionalidades diferenciadoras será la posibilidad de agitar el dispositivo para descubrir una tendencia. El sistema utilizará las preferencias del usuario para priorizar las recomendaciones.

## 6. Regla de negocio

TrendVision implementará un mecanismo de clasificación y recomendación de tendencias.

La aplicación procesará la información obtenida desde la API, considerando datos disponibles como hashtags, descripciones, categorías y estadísticas de los videos.

A partir de estos datos se calculará una puntuación de relevancia para organizar los contenidos y recomendar aquellos que tengan mayor relación con los intereses seleccionados por el usuario.

El objetivo es transformar los datos obtenidos de la API en información útil, en lugar de limitarse a mostrar contenido sin procesamiento.

## 7. Tecnologías previstas

- **Flutter:** desarrollo de la aplicación móvil.
- **Dart:** lenguaje de programación.
- **Eulerstream API:** consulta de información relacionada con TikTok.
- **Provider:** gestión del estado de la aplicación.
- **HTTP:** consumo de servicios externos.
- **Geolocator:** acceso a la ubicación GPS.
- **Sensors Plus:** lectura de datos del acelerómetro.
- **Video Player:** reproducción de contenido audiovisual.
- **Camera:** captura de fotografías, como funcionalidad complementaria.

## 8. Arquitectura del proyecto

Se plantea organizar el código mediante una separación de responsabilidades:

```text
lib/
├── main.dart
├── models/
├── services/
├── providers/
├── screens/
├── widgets/
└── utils/
```

- **models:** definición de las estructuras de datos.
- **services:** comunicación con Eulerstream y acceso a los sensores.
- **providers:** gestión del estado y datos compartidos.
- **screens:** pantallas principales de la aplicación.
- **widgets:** componentes reutilizables de la interfaz.
- **utils:** constantes y funciones auxiliares.

Las credenciales de la API deberán protegerse y no exponerse directamente en el código distribuido dentro del APK.

## 9. Validación y pruebas

Durante el desarrollo se realizarán pruebas para verificar:

- Conectividad con Eulerstream API.
- Correcta visualización de los contenidos.
- Funcionamiento de la navegación.
- Lectura del GPS y acelerómetro.
- Gestión de permisos del dispositivo.
- Tratamiento de errores de red.
- Comportamiento cuando no existan datos disponibles.
- Instalación y ejecución de la APK en un dispositivo Android físico.

## 10. Estado del proyecto

**Fase actual:** planificación e inicio del desarrollo.

Las funcionalidades descritas corresponden a los objetivos previstos y se implementarán progresivamente durante el desarrollo del proyecto.

---

**Proyecto académico – Desarrollo de aplicaciones móviles**

Tecnologías principales: Flutter, Dart, Eulerstream API y sensores móviles.