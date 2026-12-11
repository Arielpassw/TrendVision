
require("dotenv").config();

const env = {
  port: Number(process.env.PORT) || 3000,
  nodeEnv: process.env.NODE_ENV || "development",

  eulerstream: {
    baseURL:
      process.env.EULERSTREAM_BASE_URL ||
      "https://api.eulerstream.com",

    apiKey: process.env.EULERSTREAM_API_KEY || ""
  },

  corsOrigin: process.env.CORS_ORIGIN || "*"
};

module.exports = env;
