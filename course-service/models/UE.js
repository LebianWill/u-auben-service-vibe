const mongoose = require('mongoose');

const ueSchema = new mongoose.Schema({
  titre: { type: String, required: true },
  code: { type: String, required: true, unique: true },
  credits: { type: Number, required: true }
}, { timestamps: true });

module.exports = mongoose.model('UE', ueSchema);
