const mongoose = require("mongoose");

const residentProfileSchema = new mongoose.Schema(
  {
    society: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Society",
      //required: true,
    },
    resident: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    flatNumber: {
      type: String,
      //required: true,
      trim: true,
    },
    wing: {
      type: String,
      trim: true,
    },
    phone: {
      type: String,
      trim: true,
    },
    familyMembers: {
      type: Number,
      default: 1,
      //required: true,
    },
    vehicles: [
      {
        number: { type: String, required: true },
        type: {
          type: String,
          enum: ["Two wheeler", "Four wheeler"],
          required: true,
        },
      },
    ],
    polls: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Poll",
      },
    ],
    notices: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Notice",
      },
    ],
  },
  { timestamps: true }
);

module.exports = mongoose.model("ResidentProfile", residentProfileSchema);
