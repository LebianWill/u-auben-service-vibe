const mongoose = require('mongoose');

const coursSchema = new mongoose.Schema({
  titre: { type: String, required: true },
  description: { type: String },
  enseignantId: { type: String, required: true }, // ref to user-service
  ueId: { type: mongoose.Schema.Types.ObjectId, ref: 'UE', required: true }
}, { timestamps: true });

module.exports = mongoose.model('Cours', coursSchema);
