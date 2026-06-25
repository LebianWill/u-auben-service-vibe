const mongoose = require('mongoose');

const paiementSchema = new mongoose.Schema({
  etudiantId: { type: String, required: true },
  montant: { type: Number, required: true },
  devise: { type: String, default: 'XOF' },
  methode: { type: String, enum: ['Orange Money', 'Moov Money', 'Carte'], required: true },
  statut: { type: String, enum: ['en attente', 'valide', 'echoue'], default: 'en attente' },
  referenceExterne: { type: String }
}, { timestamps: true });

module.exports = mongoose.model('Paiement', paiementSchema);
