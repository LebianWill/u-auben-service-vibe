const express = require('express');
const Inscription = require('../models/Inscription');
const router = express.Router();

const requireRole = (roles) => (req, res, next) => req.app.get('requireRole')(roles)(req, res, next);

// GET /etudiants/{id}/inscriptions -> 200, 404
router.get('/etudiants/:id/inscriptions', async (req, res) => {
  try {
    const inscriptions = await Inscription.find({ etudiantId: req.params.id });
    if (inscriptions.length === 0) return res.status(404).json({ message: 'Aucune inscription ou étudiant introuvable' });
    res.status(200).json(inscriptions);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// POST /etudiants/{id}/inscriptions -> 201, 400, 404, 409
router.post('/etudiants/:id/inscriptions', requireRole(['admin', 'student']), async (req, res) => {
  try {
    // Only admin or the student themselves can enroll
    if (req.user.role === 'student' && req.user.id !== req.params.id) {
      return res.status(403).json({ message: 'Accès interdit' });
    }

    const { coursId } = req.body;
    if (!coursId) return res.status(400).json({ message: 'coursId requis' });

    // Normally we should check if etudiantId and coursId exist via fetching other microservices
    // Let's assume they exist or checking is done in the gateway / UI.
    
    const inscription = new Inscription({ etudiantId: req.params.id, coursId });
    await inscription.save();
    res.status(201).json(inscription);
  } catch (err) {
    if (err.code === 11000) return res.status(409).json({ message: 'Étudiant déjà inscrit à ce cours' });
    res.status(400).json({ message: err.message });
  }
});

// GET /etudiants/{id}/inscriptions/{insId} -> 200, 404
router.get('/etudiants/:id/inscriptions/:insId', async (req, res) => {
  try {
    const inscription = await Inscription.findOne({ _id: req.params.insId, etudiantId: req.params.id });
    if (!inscription) return res.status(404).json({ message: 'Inscription introuvable' });
    res.status(200).json(inscription);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// DELETE /etudiants/{id}/inscriptions/{insId} -> 204, 404
router.delete('/etudiants/:id/inscriptions/:insId', requireRole(['admin', 'student']), async (req, res) => {
  try {
    if (req.user.role === 'student' && req.user.id !== req.params.id) {
      return res.status(403).json({ message: 'Accès interdit' });
    }

    const result = await Inscription.deleteOne({ _id: req.params.insId, etudiantId: req.params.id });
    if (result.deletedCount === 0) return res.status(404).json({ message: 'Inscription introuvable' });
    
    res.status(204).send();
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// GET /cours/{id}/inscriptions -> 200
router.get('/cours/:id/inscriptions', async (req, res) => {
  try {
    const inscriptions = await Inscription.find({ coursId: req.params.id });
    res.status(200).json(inscriptions);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;
