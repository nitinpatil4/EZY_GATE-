const mongoose = require("mongoose");

const residentProfileSchema = new mongoose.Schema(
  {
    societyId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Society",
      required: true,
    },
    residentId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    flatNumber: {
      type: String,
      required: true,
      trim: true,
    },
    block: {
      type: String,
      trim: true,
    },
    familyMembers: {
      type: Number,
      default: 1,
    },
    vehicles: [
      {
        type: String,
      },
    ],
  },
  { timestamps: true }
);

module.exports = mongoose.model("ResidentProfile", residentProfileSchema);
