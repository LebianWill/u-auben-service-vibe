const mongoose = require('mongoose');

const inscriptionSchema = new mongoose.Schema({
  etudiantId: { type: String, required: true },
  coursId: { type: String, required: true },
  dateInscription: { type: Date, default: Date.now },
  status: { type: String, enum: ['active', 'annulee'], default: 'active' }
}, { timestamps: true });

// Un étudiant ne peut s'inscrire qu'une seule fois à un cours (actif)
// Pour éviter les conflits
inscriptionSchema.index({ etudiantId: 1, coursId: 1 }, { unique: true });

module.exports = mongoose.model('Inscription', inscriptionSchema);
