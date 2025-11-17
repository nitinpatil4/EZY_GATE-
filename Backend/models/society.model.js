const mongoose = require("mongoose");

const societySchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
    },
    address: {
      type: String,
      required: true,
    },
    city: {
      type: String,
      required: true,
    },
    pincode: {
      type: String,
      required: true,
    },
    gateCount: {
      type: Number,
      default: 1,
    },
    numberOfBuildings: {
      type: Number,
      default: 1,
    },
    totalFlats: {
      type: Number,
    },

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

module.exports = mongoose.model("Society", societySchema);
