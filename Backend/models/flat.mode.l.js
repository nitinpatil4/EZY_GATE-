const mongoose = require("mongoose");

const FlatSchema = new mongoose.Schema(
  {
    flatId: {
      type: String,
      required: true,
      unique: true, // A101, B503, etc.
      index: true,
    },

    societyId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Society",
      required: true,
      index: true,
    },

    wing: {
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

    flatPosition: {
      type: Number,
      required: true, // 1,2,3.. per floor
    },

    flatLabel: {
      type: String,
      required: true, // Display version, same as flatId usually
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
