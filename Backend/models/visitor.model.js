const mongoose = require("mongoose");

const visitorSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
    },
    guardProfile: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "GuardProfile",
    },
    society: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Society",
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
    reason: {
      type: String,
      trim: true,
    },
    isDelivery: {
      type: Boolean,
      default: false,
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Visitor", visitorSchema);
