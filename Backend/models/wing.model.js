const mongoose = require("mongoose");

const wingSchema = new mongoose.Schema({
  society: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Society",
    required: true,
  },
  name: { type: String, required: true },
  floors: { type: Number, required: true },
  flatsPerFloor: { type: Number, required: true },
  isActive: { type: Boolean, default: true },
});
module.exports = mongoose.model("Wing", wingSchema);
