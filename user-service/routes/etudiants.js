const express = require('express');
const User = require('../models/User');
const router = express.Router();

const requireRole = (roles) => (req, res, next) => req.app.get('requireRole')(roles)(req, res, next);

// GET /etudiants -> 200 ou 204
router.get('/', async (req, res) => {
  try {
    const etudiants = await User.find({ role: 'student' }).select('-password');
    if (etudiants.length === 0) return res.status(204).send();
    res.status(200).json(etudiants);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// POST /etudiants -> 201, 400, 409
router.post('/', requireRole(['admin']), async (req, res) => {
  try {
    const { email, password, nom, prenom, matricule } = req.body;
    if (!email || !password || !nom || !prenom || !matricule) {
      return res.status(400).json({ message: 'Données invalides' });
    }
    const exists = await User.findOne({ $or: [{ email }, { matricule }] });
    if (exists) return res.status(409).json({ message: 'Email ou matricule existant' });

    const newEtudiant = new User({ email, password, nom, prenom, matricule, role: 'student' });
    await newEtudiant.save();
    
    const response = newEtudiant.toObject();
    delete response.password;
    res.status(201).json(response);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// GET /etudiants/{id} -> 200, 404
router.get('/:id', async (req, res) => {
  try {
    const etudiant = await User.findOne({ _id: req.params.id, role: 'student' }).select('-password');
    if (!etudiant) return res.status(404).json({ message: 'Étudiant introuvable' });
    res.status(200).json(etudiant);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// PUT /etudiants/{id} -> 200, 404, 400
router.put('/:id', requireRole(['admin']), async (req, res) => {
  try {
    const etudiant = await User.findOne({ _id: req.params.id, role: 'student' });
    if (!etudiant) return res.status(404).json({ message: 'Étudiant introuvable' });

    const { email, nom, prenom, matricule, password } = req.body;
    if (!email || !nom || !prenom || !matricule) return res.status(400).json({ message: 'Données invalides' });

    etudiant.email = email;
    etudiant.nom = nom;
    etudiant.prenom = prenom;
    etudiant.matricule = matricule;
    if (password) etudiant.password = password;

    await etudiant.save();
    const response = etudiant.toObject();
    delete response.password;
    res.status(200).json(response);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// PATCH /etudiants/{id} -> 200, 404
router.patch('/:id', requireRole(['admin', 'student']), async (req, res) => {
  try {
    // A student can only patch themselves
    if (req.user.role === 'student' && req.user.id !== req.params.id) {
      return res.status(403).json({ message: 'Accès interdit' });
    }

    const etudiant = await User.findOne({ _id: req.params.id, role: 'student' });
    if (!etudiant) return res.status(404).json({ message: 'Étudiant introuvable' });

    const allowedFields = ['nom', 'prenom', 'email', 'matricule'];
    for (const key of Object.keys(req.body)) {
      if (allowedFields.includes(key)) {
        etudiant[key] = req.body[key];
      }
    }
    await etudiant.save();
    
    const response = etudiant.toObject();
    delete response.password;
    res.status(200).json(response);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// DELETE /etudiants/{id} -> 204, 404
router.delete('/:id', requireRole(['admin']), async (req, res) => {
  try {
    const result = await User.deleteOne({ _id: req.params.id, role: 'student' });
    if (result.deletedCount === 0) return res.status(404).json({ message: 'Étudiant introuvable' });
    res.status(204).send();
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

module.exports = router;
