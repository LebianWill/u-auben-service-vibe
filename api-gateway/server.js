const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const rateLimit = require('express-rate-limit');
const morgan = require('morgan');
const { createProxyMiddleware } = require('http-proxy-middleware');
const swaggerUi = require('swagger-ui-express');
const YAML = require('yamljs');
const path = require('path');
const dotenv = require('dotenv');
const jwt = require('jsonwebtoken');
const sanitize = require('./middleware/sanitize');

dotenv.config();

const app = express();
app.use(helmet());
app.use(sanitize);
app.use(cors({ origin: process.env.CORS_ORIGIN || 'http://localhost:3000', credentials: true }));
app.use(morgan('combined', { skip: (req) => req.path === '/healthz' || req.path === '/readyz' }));

// Load Swagger document
try {
  const swaggerDocument = YAML.load(path.join(__dirname, 'swagger.yaml'));
  app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerDocument));
} catch (e) {
  console.log('Swagger documentation not found or invalid.');
}

// Redirect root to swagger docs
app.get('/', (req, res) => {
  res.redirect('/api-docs');
});

// Health check endpoints (before auth middleware)
app.get('/healthz', (req, res) => res.status(200).json({ status: 'ok' }));
app.get('/readyz', (req, res) => res.status(200).json({ status: 'ready' }));

// Authentication Middleware for API Gateway
const authMiddleware = (req, res, next) => {
  // Public routes
  if (req.path.startsWith('/auth') || req.path.startsWith('/api-docs') || req.path === '/' || req.path === '/favicon.ico' || req.path === '/healthz' || req.path === '/readyz') {
    return next();
  }

  const token = req.headers['authorization'];
  if (!token) {
    return res.status(401).json({ message: 'Token manquant' });
  }

  try {
    const jwtSecret = process.env.JWT_SECRET;
    if (!jwtSecret) {
      return res.status(500).json({ message: 'Erreur de configuration serveur' });
    }
    const decoded = jwt.verify(token.replace('Bearer ', ''), jwtSecret);
    req.user = decoded;
    next();
  } catch (err) {
    return res.status(401).json({ message: 'Token invalide' });
  }
};

app.use(authMiddleware);

// Middleware to forward user info to microservices via headers
const forwardUserInfo = (req, res, next) => {
  if (req.user) {
    req.headers['x-user-id'] = req.user.id;
    req.headers['x-user-role'] = req.user.role;
  }
  next();
};

app.use(forwardUserInfo);

// Create proxy instances ONCE
// Use 127.0.0.1 (IPv4) to avoid IPv6 resolution issues
const userServiceProxy = createProxyMiddleware({ target: 'http://127.0.0.1:3001', changeOrigin: true });
const courseServiceProxy = createProxyMiddleware({ target: 'http://127.0.0.1:3002', changeOrigin: true });
const enrollmentServiceProxy = createProxyMiddleware({ target: 'http://127.0.0.1:3003', changeOrigin: true });
const gradingServiceProxy = createProxyMiddleware({ target: 'http://127.0.0.1:3004', changeOrigin: true });
const billingServiceProxy = createProxyMiddleware({ target: 'http://127.0.0.1:3005', changeOrigin: true });
const notificationServiceProxy = createProxyMiddleware({ target: 'http://127.0.0.1:3006', changeOrigin: true });

// Route dispatch using a single middleware that inspects req.originalUrl
// This avoids Express 5 path-to-regexp issues entirely.
app.use((req, res, next) => {
  const url = req.originalUrl;

  // Sub-resources of /etudiants -> dispatch to specialized services
  if (url.match(/^\/etudiants\/[^\/]+\/inscriptions/)) {
    return enrollmentServiceProxy(req, res, next);
  }
  if (url.match(/^\/etudiants\/[^\/]+\/notes/)) {
    return gradingServiceProxy(req, res, next);
  }
  if (url.match(/^\/etudiants\/[^\/]+\/paiements/)) {
    return billingServiceProxy(req, res, next);
  }
  if (url.match(/^\/etudiants\/[^\/]+\/notifications/)) {
    return notificationServiceProxy(req, res, next);
  }

  // /etudiants (base) -> user-service
  if (url.startsWith('/etudiants')) {
    return userServiceProxy(req, res, next);
  }

  // /cours sub-resources
  if (url.match(/^\/cours\/[^\/]+\/inscriptions/)) {
    return enrollmentServiceProxy(req, res, next);
  }
  if (url.startsWith('/cours')) {
    return courseServiceProxy(req, res, next);
  }

  // Other top-level routes
  if (url.startsWith('/auth')) {
    return userServiceProxy(req, res, next);
  }
  if (url.startsWith('/enseignants')) {
    return userServiceProxy(req, res, next);
  }
  if (url.startsWith('/ue')) {
    return courseServiceProxy(req, res, next);
  }
  if (url.startsWith('/paiements')) {
    return billingServiceProxy(req, res, next);
  }
  if (url.startsWith('/notifications')) {
    return notificationServiceProxy(req, res, next);
  }

  next();
});

// Global rate limiter
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 100,
  standardHeaders: true,
  legacyHeaders: false,
  message: { message: 'Trop de requêtes, veuillez réessayer plus tard' }
});
app.use(limiter);

const PORT = process.env.PORT || 3000;
app.listen(PORT, '127.0.0.1', () => {
  console.log(`API Gateway is running on port ${PORT}`);
});
