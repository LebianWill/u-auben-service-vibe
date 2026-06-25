const mongoose = require('mongoose');

const noteSchema = new mongoose.Schema({
  etudiantId: { type: String, required: true },
  ueId: { type: String, required: true }, // Not cours, notes are per UE according to TD
  valeur: { type: Number, required: true, min: 0, max: 20 },
  enseignantId: { type: String, required: true } // who gave the grade
}, { timestamps: true });

// Un étudiant ne peut avoir qu'une seule note finale pour une UE (ou selon la logique métier, on simplifie ici)
noteSchema.index({ etudiantId: 1, ueId: 1 }, { unique: true });

module.exports = mongoose.model('Note', noteSchema);
