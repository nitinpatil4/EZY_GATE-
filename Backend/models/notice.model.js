const mongoose = require("mongoose");

const noticeSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
    trim: true,
  },
  description: {
    type: String,
    required: true,
  },
  category: {
    type: String,
    enum: ["Maintenance", "Event", "Security", "General"],
    default: "General",
  },
  date: {
    type: Date,
    default: Date.now,
  },
  societyAdmin: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User", // actual admin user account
    required: true,
  },
  societyAdminProfile: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "SocietyAdminProfile", // profile of that user in society
    required: true,
  },
  society: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Society",
    required: true,
  },
});

module.exports = mongoose.model("Notice", noticeSchema);
