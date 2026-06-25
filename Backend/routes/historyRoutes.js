const express = require("express");
const router = express.Router();
const ChatHistory = require("../models/ChatHistory");

// Dashboard Stats API
router.get("/stats/:userId", async (req, res) => {
  try {
    const chats = await ChatHistory.find({
      userId: req.params.userId,
    }).sort({ createdAt: -1 });

    res.json({
      totalChats: chats.length,
      lastSymptom: chats[0]?.symptoms || "N/A",
      lastSpecialization: chats[0]?.specialization || "N/A",
      recentChats: chats.slice(0, 5),
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
});

// User Chat History API
router.get("/:userId", async (req, res) => {
  try {
    const history = await ChatHistory.find({
      userId: req.params.userId,
    }).sort({ createdAt: -1 });

    res.json(history);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
});

module.exports = router;