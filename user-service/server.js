const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const helmet = require('helmet');
const morgan = require('morgan');
const dotenv = require('dotenv');
const sanitize = require('./middleware/sanitize');

dotenv.config();

const app = express();
app.use(helmet());
app.use(sanitize);
app.use(cors({ origin: process.env.CORS_ORIGIN || 'http://localhost:3000', credentials: true }));
app.use(express.json({ limit: '10kb' }));
app.use(morgan('combined', { skip: (req) => req.path === '/healthz' || req.path === '/readyz' }));

mongoose.connect(process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/user-service')
  .then(() => console.log('MongoDB connected for User Service'))
  .catch(err => console.log('MongoDB connection error:', err));

// Extract user from headers (from API Gateway)
app.use((req, res, next) => {
  if (req.headers['x-user-id']) {
    req.user = { id: req.headers['x-user-id'], role: req.headers['x-user-role'] };
  }
  next();
});

// Middleware for role checking
const requireRole = (roles) => (req, res, next) => {
  if (!req.user || !roles.includes(req.user.role)) {
    return res.status(403).json({ message: 'Accès interdit' });
  }
  next();
};

// Expose role middleware globally for routes
app.set('requireRole', requireRole);

app.use('/auth', require('./routes/auth'));
app.use('/etudiants', require('./routes/etudiants'));
app.use('/enseignants', require('./routes/enseignants'));

// Health check for Kubernetes
app.get('/healthz', (req, res) => res.status(200).json({ status: 'ok' }));
app.get('/readyz', (req, res) => res.status(200).json({ status: 'ready' }));

const PORT = process.env.PORT || 3001;
app.listen(PORT, '127.0.0.1', () => console.log(`User Service running on port ${PORT}`));
