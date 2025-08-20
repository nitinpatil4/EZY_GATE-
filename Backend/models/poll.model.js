const mongoose = require("mongoose");

const pollSchema = new mongoose.Schema(
  {
    question: {
      type: String,
      required: true,
      trim: true,
    },
    options: [
      {
        text: { type: String, required: true },   // Option text
        votes: { type: Number, default: 0 },      // Count of votes
      },
    ],
    createdBy: {
      type: mongoose.Schema.Types.ObjectId, // Reference to Admin
      ref: "User",
      required: true,
    },
    responses: [
      {
        user: {
          type: mongoose.Schema.Types.ObjectId,
          ref: "User",
          required: true,
        },
        selectedOption: {
          type: Number, // stores index of chosen option (0-3)
          required: true,
        },
      },
    ],
    expiresAt: {
      type: Date, // Optional expiry date for poll
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Poll", pollSchema);
