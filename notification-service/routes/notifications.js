const express = require('express');
const Notification = require('../models/Notification');
const router = express.Router();

const requireRole = (roles) => (req, res, next) => req.app.get('requireRole')(roles)(req, res, next);

// GET /etudiants/{id}/notifications -> 200, 204, 404
router.get('/etudiants/:id/notifications', requireRole(['admin', 'student']), async (req, res) => {
  try {
    if (req.user.role === 'student' && req.user.id !== req.params.id) {
      return res.status(403).json({ message: 'Accès interdit' });
    }
    const notifications = await Notification.find({ etudiantId: req.params.id }).sort('-createdAt');
    if (notifications.length === 0) return res.status(204).send();
    res.status(200).json(notifications);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// POST /etudiants/{id}/notifications (Admin only)
router.post('/etudiants/:id/notifications', requireRole(['admin']), async (req, res) => {
  try {
    const { message } = req.body;
    if (!message) return res.status(400).json({ message: 'Message requis' });
    const notification = new Notification({ etudiantId: req.params.id, message });
    await notification.save();
    res.status(201).json(notification);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// GET /notifications/{id} -> 200, 404
router.get('/notifications/:id', async (req, res) => {
  try {
    const notification = await Notification.findById(req.params.id);
    if (!notification) return res.status(404).json({ message: 'Notification introuvable' });
    
    if (req.user && req.user.role === 'student' && notification.etudiantId !== req.user.id) {
      return res.status(403).json({ message: 'Accès interdit' });
    }

    res.status(200).json(notification);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// PUT /notifications/{id} -> 200, 404 (Marquer comme lu, idempotent)
router.put('/notifications/:id', requireRole(['admin', 'student']), async (req, res) => {
  try {
    const notification = await Notification.findById(req.params.id);
    if (!notification) return res.status(404).json({ message: 'Notification introuvable' });

    if (req.user.role === 'student' && notification.etudiantId !== req.user.id) {
      return res.status(403).json({ message: 'Accès interdit' });
    }

    notification.lue = true;
    await notification.save();
    
    res.status(200).json(notification);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// DELETE /notifications/{id} -> 204, 404
router.delete('/notifications/:id', requireRole(['admin', 'student']), async (req, res) => {
  try {
    const notification = await Notification.findById(req.params.id);
    if (!notification) return res.status(404).json({ message: 'Notification introuvable' });

    if (req.user.role === 'student' && notification.etudiantId !== req.user.id) {
      return res.status(403).json({ message: 'Accès interdit' });
    }

    await Notification.deleteOne({ _id: req.params.id });
    res.status(204).send();
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;
