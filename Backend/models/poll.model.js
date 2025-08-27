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
        text: { type: String, required: true }, // Option text
        votes: { type: Number, default: 0 }, // Count of votes
      },
    ],
    createdBy: {
      type: mongoose.Schema.Types.ObjectId, // Reference to Admin
      ref: "SocietyAdminProfile",
      required: true,
    },
    responses: [
      {
        resident: {
          type: mongoose.Schema.Types.ObjectId,
          ref: "ResidentProfile",
        },
        selectedOption: {
          type: Number,
        },
      },
    ],
    expiresAt: {
      type: Date,
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Poll", pollSchema);
