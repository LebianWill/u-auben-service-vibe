const express = require('express');
const User = require('../models/User');
const router = express.Router();

const requireRole = (roles) => (req, res, next) => req.app.get('requireRole')(roles)(req, res, next);

// GET /enseignants -> 200 ou 204
router.get('/', async (req, res) => {
  try {
    const enseignants = await User.find({ role: 'teacher' }).select('-password');
    if (enseignants.length === 0) return res.status(204).send();
    res.status(200).json(enseignants);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// POST /enseignants -> 201, 400
router.post('/', requireRole(['admin']), async (req, res) => {
  try {
    const { email, password, nom, prenom, matricule } = req.body;
    if (!email || !password || !nom || !prenom) {
      return res.status(400).json({ message: 'Données invalides' });
    }
    const exists = await User.findOne({ email });
    if (exists) return res.status(400).json({ message: 'Email existant' });

    const newEnseignant = new User({ email, password, nom, prenom, matricule, role: 'teacher' });
    await newEnseignant.save();
    
    const response = newEnseignant.toObject();
    delete response.password;
    res.status(201).json(response);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// GET /enseignants/{id} -> 200, 404
router.get('/:id', async (req, res) => {
  try {
    const enseignant = await User.findOne({ _id: req.params.id, role: 'teacher' }).select('-password');
    if (!enseignant) return res.status(404).json({ message: 'Enseignant introuvable' });
    res.status(200).json(enseignant);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// Note: GET /enseignants/{id}/cours is handled in course-service or by proxying to course-service.
// Wait, the API Gateway sends `/enseignants` here. What about `/enseignants/:id/cours`?
// The instructions for api-gateway route `/enseignants` entirely to `user-service`.
// If user-service needs to return courses for a teacher, it has to fetch them from course-service.
// Or we could have API Gateway intercept `/enseignants/:id/cours` and send to `course-service`.
// Let's implement it by fetching from course-service internally.
// We fetch courses directly via node fetch (built-in)
// Let's just update api-gateway `server.js` later or let course-service handle it, and use fetch here. Node 18+ has fetch built-in!

router.get('/:id/cours', async (req, res) => {
  try {
    // Check if teacher exists
    const enseignant = await User.findOne({ _id: req.params.id, role: 'teacher' });
    if (!enseignant) return res.status(404).json({ message: 'Enseignant introuvable' });

    // Fetch courses from course-service
    const courseServiceUrl = process.env.COURSE_SERVICE_URL || 'http://127.0.0.1:3002';
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 5000);
    const response = await fetch(`${courseServiceUrl}/cours?enseignantId=${req.params.id}`, { signal: controller.signal });
    clearTimeout(timeout);
    if (!response.ok) {
      if (response.status === 204) return res.status(200).json([]);
      throw new Error('Erreur de communication avec course-service');
    }
    const cours = await response.json();
    res.status(200).json(cours);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;
