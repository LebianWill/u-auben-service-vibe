const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const helmet = require('helmet');
const morgan = require('morgan');
const dotenv = require('dotenv');

dotenv.config();

const app = express();
app.use(helmet());
app.use(cors({ origin: process.env.CORS_ORIGIN || 'http://localhost:3000', credentials: true }));
app.use(express.json({ limit: '10kb' }));
app.use(morgan('combined', { skip: (req) => req.path === '/healthz' || req.path === '/readyz' }));

mongoose.connect(process.env.MONGO_URI || 'mongodb://127.0.0.1:27022/notification-service')
  .then(() => console.log('MongoDB connected for Notification Service'))
  .catch(err => console.log('MongoDB connection error:', err));

app.use((req, res, next) => {
  if (req.headers['x-user-id']) {
    req.user = { id: req.headers['x-user-id'], role: req.headers['x-user-role'] };
  }
  next();
});

const requireRole = (roles) => (req, res, next) => {
  if (!req.user || !roles.includes(req.user.role)) {
    return res.status(403).json({ message: 'Accès interdit' });
  }
  next();
};
app.set('requireRole', requireRole);

app.use('/', require('./routes/notifications'));

app.get('/healthz', (req, res) => res.status(200).json({ status: 'ok' }));
app.get('/readyz', (req, res) => res.status(200).json({ status: 'ready' }));

const PORT = process.env.PORT || 3006;
app.listen(PORT, '127.0.0.1', () => console.log(`Notification Service running on port ${PORT}`));
