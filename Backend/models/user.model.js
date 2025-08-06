const mongoose = require("mongoose");

const userSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    email: { type: String, required: true },
    password: { type: String, required: true },
    securityQuestion: { type: String, required: true },
    securityAnswer: { type: String, required: true },
    role: {
      type: String,
      enum: ["manager", "resident", "guard", "admin"],
      default: "resident",
    },
    societyId: { type: mongoose.Schema.Types.ObjectId, ref: "Society" },
  },
  { timestamps: true }
);

module.exports = mongoose.model("User", userSchema);
