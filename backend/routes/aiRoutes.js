const express = require("express");

const router = express.Router();

const {
    getRecommendation,
    chatbotResponse
} = require("../controllers/aiController");

router.post("/recommend", getRecommendation);

router.post("/chat", chatbotResponse);

module.exports = router;