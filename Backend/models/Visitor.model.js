const mongoose = require("mongoose");

const visitorSchema = new mongoose.Schema(
  {
    name: String,
    flat: String,
    purpose: String,
    inTime: Date,
    outTime: Date,
    approved: { type: Boolean, default: false },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Visitor", visitorSchema);
