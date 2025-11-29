const mongoose = require("mongoose");

const visitorSchema = new mongoose.Schema(
  {
    name: { type: String, required: true }, // NOT visitorName
    society: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Society",
      required: true,
    },
    guardProfile: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "GuardProfile",
      required: true,
    },
    residentName: { type: String, required: true },
    flatNumber: { type: String, required: true },
    wing: { type: String, required: true },
    gate: { type: String, required: true },
    contactNumber: { type: String, required: true },
    purpose: { type: String },
    isDelivery: { type: Boolean, default: false },
    status: {
      type: String,
      enum: ["pending", "approved", "rejected"],
      default: "pending",
    }, // Add this field
    checkInTime: { type: Date, default: Date.now },
    checkOutTime: { type: Date },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Visitor", visitorSchema);
