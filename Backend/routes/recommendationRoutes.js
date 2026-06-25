const express = require("express");
const axios = require("axios");
const Doctor = require("../models/Doctor");
const ChatHistory = require("../models/ChatHistory");
const medicalKnowledge = require("../data/medicalKnowledge");

const router = express.Router();

function getBestSpecialization(symptoms) {
  const text = symptoms.toLowerCase();

  let bestMatch = {
    specialization: "General Physician",
    score: 0,
  };

  medicalKnowledge.forEach((item) => {
    let score = 0;

    item.keywords.forEach((keyword) => {
      if (text.includes(keyword.toLowerCase())) {
        score += 1;
      }
    });

    if (score > bestMatch.score) {
      bestMatch = {
        specialization: item.specialization,
        score,
      };
    }
  });

  return bestMatch.specialization;
}

async function getAiResponseFromN8n(symptoms) {
  try {
    const response = await axios.post(process.env.N8N_RECOMMEND_WEBHOOK, {
      symptoms,
    });

    return response.data;
  } catch (error) {
    console.log("n8n/Groq error:", error.message);
    return null;
  }
}

router.post("/", async (req, res) => {
  try {
    const { symptoms } = req.body;

    if (!symptoms) {
      return res.status(400).json({
        message: "Symptoms are required",
      });
    }

    const aiResponse = await getAiResponseFromN8n(symptoms);

    if (aiResponse?.type === "chat") {
      return res.json({
        type: "chat",
        message:
          aiResponse.message ||
          "Hello 👋 Please tell me your symptoms so I can suggest the right doctor.",
        doctors: [],
        source: "n8n + Groq AI",
      });
    }

    let specialization = aiResponse?.specialization;

    if (!specialization) {
      specialization = getBestSpecialization(symptoms);
    }

    const doctors = await Doctor.find({ specialization });

    await ChatHistory.create({
      userId: req.body.userId || "guest",
      symptoms,
      specialization,
      doctors,
    });

    res.json({
      type: "medical",
      specialization,
      doctors,
      source: aiResponse?.specialization ? "n8n + Groq AI" : "RAG Knowledge Base",
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;