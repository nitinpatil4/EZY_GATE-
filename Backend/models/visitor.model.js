const mongoose = require("mongoose");

const visitorSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
    },
    contactNumber: {
      type: Number,
      required: true,
      trim: true,
    },
    residentName: {
      type: String,
      required: true,
      trim: true,
    },
    flatNumber: {
      type: Number,
      required: true,
    },
    wing: {
      type: String,
      required: true,
      trim: true,
    },
    gate: {
      type: String,
      required: true,
      trim: true,
    },
    checkInTime: {
      type: Date,
      required: true,
      default: Date.now,
    },
    status: {
      type: String,
      enum: ["pending", "approved", "rejected"],
      default: "pending",
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Visitor", visitorSchema);
