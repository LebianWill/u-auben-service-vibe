const express = require('express');
const UE = require('../models/UE');
const Cours = require('../models/Cours');
const router = express.Router();

const requireRole = (roles) => (req, res, next) => req.app.get('requireRole')(roles)(req, res, next);

// GET /ue -> 200, 204
router.get('/', async (req, res) => {
  try {
    const ues = await UE.find();
    if (ues.length === 0) return res.status(204).send();
    res.status(200).json(ues);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// POST /ue -> 201, 400
router.post('/', requireRole(['admin']), async (req, res) => {
  try {
    const { titre, code, credits } = req.body;
    if (!titre || !code || credits == null) return res.status(400).json({ message: 'Données invalides' });

    const ue = new UE({ titre, code, credits });
    await ue.save();
    res.status(201).json(ue);
  } catch (err) {
    if (err.code === 11000) return res.status(400).json({ message: 'Code UE existant' });
    res.status(400).json({ message: err.message });
  }
});

// GET /ue/{id} -> 200, 404
router.get('/:id', async (req, res) => {
  try {
    const ue = await UE.findById(req.params.id);
    if (!ue) return res.status(404).json({ message: 'UE introuvable' });
    res.status(200).json(ue);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// PUT /ue/{id} -> 200, 404
router.put('/:id', requireRole(['admin']), async (req, res) => {
  try {
    const { titre, code, credits } = req.body;
    const ue = await UE.findByIdAndUpdate(
      req.params.id,
      { titre, code, credits },
      { new: true, runValidators: true }
    );
    if (!ue) return res.status(404).json({ message: 'UE introuvable' });
    res.status(200).json(ue);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// DELETE /ue/{id} -> 204, 404
router.delete('/:id', requireRole(['admin']), async (req, res) => {
  try {
    const result = await UE.deleteOne({ _id: req.params.id });
    if (result.deletedCount === 0) return res.status(404).json({ message: 'UE introuvable' });
    
    // Cascading delete for related courses could be done here, or we prevent deletion
    // We assume simple deletion for now.
    res.status(204).send();
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// GET /ue/{id}/cours -> 200
router.get('/:id/cours', async (req, res) => {
  try {
    const cours = await Cours.find({ ueId: req.params.id });
    res.status(200).json(cours);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;
