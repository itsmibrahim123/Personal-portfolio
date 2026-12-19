const express = require("express");
const router = express.Router();
const controller = require("../controllers/portfolioController");

// Public API Routes
router.get("/ventures", controller.getVentures);
router.get("/skills", controller.getSkills);
router.get("/chess", controller.getChess);
router.get("/profile", controller.getProfile);
router.post("/contact", controller.handleContact);

// System Health & Diagnostics
router.get("/health", (req, res) => {
  res.status(200).json({
    status: "HEALTHY",
    service: "itsmibrahim-portfolio-backend",
    uptime: process.uptime(),
    timestamp: new Date().toISOString(),
    endpoints: [
      "GET /api/v1/ventures",
      "GET /api/v1/skills",
      "GET /api/v1/chess",
      "GET /api/v1/profile",
      "POST /api/v1/contact"
    ]
  });
});

module.exports = router;
