const express = require("express");
const cors = require("cors");
const path = require("path");
require("dotenv").config();

const apiRoutes = require("./routes/api");

const app = express();
const PORT = process.env.PORT || 5001;

// Middleware
app.use(cors({
  origin: "*",
  methods: ["GET", "POST", "OPTIONS"],
  allowedHeaders: ["Content-Type", "Authorization"]
}));

app.use(express.json({ limit: "1mb" }));
app.use(express.urlencoded({ extended: true }));

// Request Logger
app.use((req, res, next) => {
  const start = Date.now();
  res.on("finish", () => {
    const duration = Date.now() - start;
    console.log(`[${new Date().toISOString()}] ${req.method} ${req.originalUrl} -> ${res.statusCode} (${duration}ms)`);
  });
  next();
});

// Mount Routes (both /api/v1 and /api for seamless developer & CLI ergonomics)
app.use("/api/v1", apiRoutes);
app.use("/api", apiRoutes);

// Check if production client build exists and serve it
const clientDistPath = path.join(__dirname, "../client/dist");
app.use(express.static(clientDistPath));

// API Root info when requested with /api or Accept: application/json
app.get("/api-docs", (req, res) => {
  res.json({
    service: "Sheikh Muhammad Ibrahim (itsmibrahim) Engineering Portfolio API",
    status: "ONLINE",
    version: "1.0.0",
    docs: {
      ventures: "/api/v1/ventures",
      skills: "/api/v1/skills",
      chess: "/api/v1/chess",
      profile: "/api/v1/profile",
      contact: "POST /api/v1/contact"
    }
  });
});

// Single-page application route: serve index.html for all client routes
app.get("*", (req, res, next) => {
  if (req.originalUrl.startsWith("/api")) {
    return res.status(404).json({ error: "API endpoint not found." });
  }
  const indexPath = path.join(clientDistPath, "index.html");
  res.sendFile(indexPath, (err) => {
    if (err) {
      res.status(404).json({ error: "Client build not found. Run 'npm run build' first." });
    }
  });
});

// Global Error Handler
app.use((err, req, res, next) => {
  console.error("Server Error:", err);
  res.status(500).json({
    success: false,
    error: "Internal Systems Architecture Fault",
    message: err.message
  });
});

app.listen(PORT, () => {
  console.log(`=======================================================`);
  console.log(`🚀 Ibrahim's Portfolio API Engine running on port ${PORT}`);
  console.log(`📡 Endpoints active: http://localhost:${PORT}/api/v1/ventures`);
  console.log(`♟️ Chess & Strategy: http://localhost:${PORT}/api/v1/chess`);
  console.log(`=======================================================`);
});
