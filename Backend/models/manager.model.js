const mongoose = require('mongoose');

const managerProfileSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  societyId: { type: mongoose.Schema.Types.ObjectId, ref: 'Society', required: true },
  designation: {
    type: String,
    enum: ['secretary', 'president', 'treasurer', 'committee'],
    required: true,
  },
  permissions: [{ type: String }],
}, { timestamps: true });

module.exports = mongoose.model('ManagerProfile', managerProfileSchema);
