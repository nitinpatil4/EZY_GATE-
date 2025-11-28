const mongoose = require("mongoose");

const FlatSchema = new mongoose.Schema(
  {
    society: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Society",
      required: true,
      index: true,
    },
    wing: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Society",
      required: true,
    },
    wingName: {
      type: String,
      required: true,
    },

    floorNumber: {
      type: Number,
      required: true,
    },

    flatNumber: {
      type: Number,
      required: true,
    },

    flatType: {
      type: String,
      enum: ["1BHK", "2BHK", "3BHK", "4BHK", "Penthouse", "Studio", "Other"],
      default: "Other",
    },

    area: {
      type: Number, // in sq. ft.
      default: null,
    },

    isActive: {
      type: Boolean,
      default: true,
    },
  },
  { timestamps: true } // auto adds createdAt & updatedAt
);

module.exports = mongoose.model("Flat", FlatSchema);
