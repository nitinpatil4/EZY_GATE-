// const mongoose = require("mongoose");

// const societyAdminProfileSchema = new mongoose.Schema(
//   {
//     societyAdmin: {
//       type: mongoose.Schema.Types.ObjectId,
//       ref: "User",
//       required: true,
//       unique: true,
//     },
//     society: {
//       type: mongoose.Schema.Types.ObjectId,
//       ref: "Society",
//       required: true,
//     },

//     notices: [
//       {
//         type: mongoose.Schema.Types.ObjectId,
//         ref: "Notice",
//       },
//     ],

//     polls: [
//       {
//         type: mongoose.Schema.Types.ObjectId,
//         ref: "Poll",
//       },
//     ],
//   },
//   { timestamps: true }
// );

// module.exports = mongoose.model(
//   "SocietyAdminProfile",
//   societyAdminProfileSchema
// );
