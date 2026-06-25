const express = require('express');
const Note = require('../models/Note');
const router = express.Router();

const requireRole = (roles) => (req, res, next) => req.app.get('requireRole')(roles)(req, res, next);

// GET /etudiants/{id}/notes -> 200, 404
router.get('/:id/notes', async (req, res) => {
  try {
    const notes = await Note.find({ etudiantId: req.params.id });
    if (notes.length === 0) return res.status(404).json({ message: 'Aucune note ou étudiant introuvable' });
    res.status(200).json(notes);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// GET /etudiants/{id}/notes/{ueId} -> 200, 404
router.get('/:id/notes/:ueId', async (req, res) => {
  try {
    const note = await Note.findOne({ etudiantId: req.params.id, ueId: req.params.ueId });
    if (!note) return res.status(404).json({ message: 'Note introuvable' });
    res.status(200).json(note);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// POST /etudiants/{id}/notes -> 201, 400, 403
router.post('/:id/notes', requireRole(['admin', 'teacher']), async (req, res) => {
  try {
    const { ueId, valeur } = req.body;
    if (!ueId || valeur == null) return res.status(400).json({ message: 'Données invalides' });

    const note = new Note({
      etudiantId: req.params.id,
      ueId,
      valeur,
      enseignantId: req.user.id
    });
    await note.save();
    res.status(201).json(note);
  } catch (err) {
    if (err.code === 11000) return res.status(400).json({ message: 'Note existante pour cette UE' });
    res.status(400).json({ message: err.message });
  }
});

// PUT /etudiants/{id}/notes/{noteId} -> 200, 404, 403
router.put('/:id/notes/:noteId', requireRole(['admin', 'teacher']), async (req, res) => {
  try {
    const { valeur } = req.body;
    if (valeur == null) return res.status(400).json({ message: 'Données invalides' });

    const note = await Note.findOneAndUpdate(
      { _id: req.params.noteId, etudiantId: req.params.id },
      { valeur, enseignantId: req.user.id }, // on trace le dernier modificateur
      { new: true, runValidators: true }
    );
    if (!note) return res.status(404).json({ message: 'Note introuvable' });
    res.status(200).json(note);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// DELETE /etudiants/{id}/notes/{noteId} -> 204, 404, 403
router.delete('/:id/notes/:noteId', requireRole(['admin', 'teacher']), async (req, res) => {
  try {
    const result = await Note.deleteOne({ _id: req.params.noteId, etudiantId: req.params.id });
    if (result.deletedCount === 0) return res.status(404).json({ message: 'Note introuvable' });
    
    res.status(204).send();
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;
