const express = require('express');
const Paiement = require('../models/Paiement');
const router = express.Router();

const requireRole = (roles) => (req, res, next) => req.app.get('requireRole')(roles)(req, res, next);

// GET /etudiants/{id}/paiements -> 200, 404
router.get('/etudiants/:id/paiements', requireRole(['admin', 'student']), async (req, res) => {
  try {
    if (req.user.role === 'student' && req.user.id !== req.params.id) {
      return res.status(403).json({ message: 'Accès interdit' });
    }
    const paiements = await Paiement.find({ etudiantId: req.params.id });
    if (paiements.length === 0) return res.status(404).json({ message: 'Aucun paiement ou étudiant introuvable' });
    res.status(200).json(paiements);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// POST /etudiants/{id}/paiements -> 201, 400, 402, 502
router.post('/etudiants/:id/paiements', requireRole(['admin', 'student']), async (req, res) => {
  try {
    if (req.user.role === 'student' && req.user.id !== req.params.id) {
      return res.status(403).json({ message: 'Accès interdit' });
    }

    const { montant, methode } = req.body;
    if (!montant || !methode) return res.status(400).json({ message: 'Données invalides' });

    // Simulation d'intégration Mobile Money
    const r = Math.random();
    if (r < 0.2) {
      // 20% de chances : solde insuffisant (402 Payment Required)
      const p = new Paiement({ etudiantId: req.params.id, montant, methode, statut: 'echoue' });
      await p.save();
      return res.status(402).json({ message: 'Paiement refusé: Solde insuffisant', paiement: p });
    } else if (r < 0.3) {
      // 10% de chances : passerelle injoignable (502 Bad Gateway)
      return res.status(502).json({ message: 'Erreur passerelle Mobile Money' });
    }

    // Succès
    const p = new Paiement({ etudiantId: req.params.id, montant, methode, statut: 'valide', referenceExterne: `TX-${Date.now()}` });
    await p.save();
    
    // Communication optionnelle avec Notification Service
    try {
      const notificationServiceUrl = process.env.NOTIFICATION_SERVICE_URL || 'http://127.0.0.1:3006';
      const controller = new AbortController();
      const timeout = setTimeout(() => controller.abort(), 5000);
      await fetch(`${notificationServiceUrl}/etudiants/${req.params.id}/notifications`, {
        signal: controller.signal,
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: `Paiement de ${montant} XOF validé.` })
      });
      clearTimeout(timeout);
    } catch(e) {
      clearTimeout(timeout);
      console.log('Failed to send notification');
    }

    res.status(201).json(p);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// GET /paiements/{id} -> 200, 404
router.get('/paiements/:id', async (req, res) => {
  try {
    const paiement = await Paiement.findById(req.params.id);
    if (!paiement) return res.status(404).json({ message: 'Paiement introuvable' });
    
    if (req.user.role === 'student' && paiement.etudiantId !== req.user.id) {
      return res.status(403).json({ message: 'Accès interdit' });
    }

    res.status(200).json(paiement);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// GET /paiements/{id}/statut -> 200
router.get('/paiements/:id/statut', async (req, res) => {
  try {
    const paiement = await Paiement.findById(req.params.id);
    if (!paiement) return res.status(404).json({ message: 'Paiement introuvable' });
    
    if (req.user.role === 'student' && paiement.etudiantId !== req.user.id) {
      return res.status(403).json({ message: 'Accès interdit' });
    }

    res.status(200).json({ statut: paiement.statut });
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

module.exports = router;
