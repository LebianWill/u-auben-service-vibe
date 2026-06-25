const express = require('express');
const Cours = require('../models/Cours');
const router = express.Router();

const requireRole = (roles) => (req, res, next) => req.app.get('requireRole')(roles)(req, res, next);

// GET /cours -> 200, 204
router.get('/', async (req, res) => {
  try {
    const filter = {};
    if (req.query.enseignantId) {
      filter.enseignantId = req.query.enseignantId;
    }
    const cours = await Cours.find(filter).populate('ueId');
    if (cours.length === 0) return res.status(204).send();
    res.status(200).json(cours);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// POST /cours -> 201, 400
router.post('/', requireRole(['admin']), async (req, res) => {
  try {
    const { titre, description, enseignantId, ueId } = req.body;
    if (!titre || !enseignantId || !ueId) return res.status(400).json({ message: 'Données invalides' });

    const cours = new Cours({ titre, description, enseignantId, ueId });
    await cours.save();
    res.status(201).json(cours);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// GET /cours/{id} -> 200, 404
router.get('/:id', async (req, res) => {
  try {
    const cours = await Cours.findById(req.params.id).populate('ueId');
    if (!cours) return res.status(404).json({ message: 'Cours introuvable' });
    res.status(200).json(cours);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// PUT /cours/{id} -> 200, 404
router.put('/:id', requireRole(['admin']), async (req, res) => {
  try {
    const { titre, description, enseignantId, ueId } = req.body;
    const cours = await Cours.findByIdAndUpdate(
      req.params.id,
      { titre, description, enseignantId, ueId },
      { new: true, runValidators: true }
    );
    if (!cours) return res.status(404).json({ message: 'Cours introuvable' });
    res.status(200).json(cours);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// DELETE /cours/{id} -> 204, 404, 409 (conflict if active inscriptions)
router.delete('/:id', requireRole(['admin']), async (req, res) => {
  try {
    // Communication with enrollment-service to check for active inscriptions
    const enrollmentServiceUrl = process.env.ENROLLMENT_SERVICE_URL || 'http://127.0.0.1:3003';
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 5000);
    const response = await fetch(`${enrollmentServiceUrl}/cours/${req.params.id}/inscriptions`, { signal: controller.signal });
    clearTimeout(timeout);
    if (response.ok && response.status === 200) {
      const inscriptions = await response.json();
      if (inscriptions.length > 0) {
        return res.status(409).json({ message: 'Impossible de supprimer : inscriptions actives' });
      }
    }

    const result = await Cours.deleteOne({ _id: req.params.id });
    if (result.deletedCount === 0) return res.status(404).json({ message: 'Cours introuvable' });
    
    res.status(204).send();
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;
