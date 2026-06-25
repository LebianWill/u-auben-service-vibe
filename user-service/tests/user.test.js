const request = require('supertest');
const mongoose = require('mongoose');
const express = require('express');
const User = require('../models/User');
const etudiantsRouter = require('../routes/etudiants');
const authRouter = require('../routes/auth');

const app = express();
app.use(express.json());

app.use((req, res, next) => {
  if (req.headers['x-user-id']) {
    req.user = { id: req.headers['x-user-id'], role: req.headers['x-user-role'] };
  }
  next();
});

const requireRole = (roles) => (req, res, next) => {
  if (!req.user || !roles.includes(req.user.role)) return res.status(403).json({ message: 'Interdit' });
  next();
};
app.set('requireRole', requireRole);

app.use('/auth', authRouter);
app.use('/etudiants', etudiantsRouter);

describe('User Service Tests', () => {
  beforeAll(async () => {
    await mongoose.connect('mongodb://127.0.0.1:27017/test-user-service');
  });

  afterAll(async () => {
    await mongoose.connection.dropDatabase();
    await mongoose.connection.close();
  });

  beforeEach(async () => {
    await User.deleteMany({});
  });

  it('should list empty students and return 204', async () => {
    const res = await request(app).get('/etudiants');
    expect(res.statusCode).toEqual(204);
  });

  it('should not allow creating student without admin role', async () => {
    const res = await request(app)
      .post('/etudiants')
      .set('x-user-id', '123')
      .set('x-user-role', 'student') // Not admin
      .send({ email: 'test@test.com', password: '123', nom: 'A', prenom: 'B', matricule: 'M123' });
    expect(res.statusCode).toEqual(403);
  });

  it('should create student with admin role', async () => {
    const res = await request(app)
      .post('/etudiants')
      .set('x-user-id', 'adminId')
      .set('x-user-role', 'admin') // Admin
      .send({ email: 'test@test.com', password: '123', nom: 'A', prenom: 'B', matricule: 'M123' });
    expect(res.statusCode).toEqual(201);
    expect(res.body.email).toBe('test@test.com');
  });
});
