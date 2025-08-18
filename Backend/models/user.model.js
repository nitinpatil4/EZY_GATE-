const mongoose = require("mongoose");

const userSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    password: { type: String, required: true },
    securityQuestion: { type: String, required: true },
    securityAnswer: { type: String, required: true },
    role: {
      type: String,
      enum: ["society_admin", "resident", "guard", "admin"],
      default: "resident",
      required: true,
    },
    societyId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Society",
    },
    profile: {
      type: mongoose.Schema.Types.ObjectId,
      refPath: "roleProfileModel", // dynamic reference to profile
    },
    roleProfileModel: {
      type: String,
      enum: ["SocietyAdminProfile", "ResidentProfile", "GuardProfile"],
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("User", userSchema);
