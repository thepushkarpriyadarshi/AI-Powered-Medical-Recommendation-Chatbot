const mongoose = require("mongoose");

const chatHistorySchema = new mongoose.Schema(
  {
    userId: {
      type: String,
      required: true,
    },
    symptoms: {
      type: String,
      required: true,
    },
    specialization: {
      type: String,
      required: true,
    },
    doctors: {
      type: Array,
      default: [],
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("ChatHistory", chatHistorySchema);