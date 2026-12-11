
const express = require("express");
const cors = require("cors");
const helmet = require("helmet");

const env = require("./config/env");
const errorMiddleware = require("./middlewares/error.middleware");

const app = express();

// Rutas
const eulerstreamRoutes = require("./routes/eulerstream.routes");

// Rutas de recomendaciones
const recommendationRoutes = require("./routes/recommendation.routes");

// Seguridad HTTP
app.use(helmet());

// CORS
app.use(
  cors({
    origin:
      env.corsOrigin === "*"
        ? "*"
        : env.corsOrigin.split(",")
  })
);

// Procesamiento JSON
app.use(express.json());

// Ruta principal
app.get("/", (req, res) => {
  res.json({
    success: true,
    name: "TrendVision API",
    version: "1.0.0",
    message: "Backend funcionando correctamente"
  });
});

// Verificación del servidor
app.get("/api/health", (req, res) => {
  res.status(200).json({
    success: true,
    status: "online",
    service: "TrendVision Backend",
    timestamp: new Date().toISOString()
  });
});

// Rutas de integración con Eulerstream
app.use("/api/eulerstream", eulerstreamRoutes);

// Rutas de recomendaciones
app.use("/api/recommendations", recommendationRoutes);

// Middleware global de errores
app.use(errorMiddleware);

// Iniciar servidor
app.listen(env.port, "0.0.0.0", () => {
  console.log("-----------------------------------");
  console.log(" TrendVision Backend");
  console.log("-----------------------------------");
  console.log(` Servidor: http://localhost:${env.port}`);
  console.log(` Entorno: ${env.nodeEnv}`);
   console.log(`URL: http://localhost:${env.port}`);
  console.log(`Estado: http://localhost:${env.port}/api/health`);
  console.log(` Estado: ONLINE`);
  console.log("-----------------------------------");
});
