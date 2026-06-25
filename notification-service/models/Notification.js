const mongoose = require('mongoose');

const notificationSchema = new mongoose.Schema({
  etudiantId: { type: String, required: true },
  message: { type: String, required: true },
  lue: { type: Boolean, default: false }
}, { timestamps: true });

module.exports = mongoose.model('Notification', notificationSchema);
