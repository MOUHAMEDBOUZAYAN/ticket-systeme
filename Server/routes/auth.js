// Routes d'authentification
const express = require('express');
const router = express.Router();
const { register, login, getProfile } = require('../controllers/authController');
const { authenticateToken } = require('../middleware/auth');
const { validateRegister, validateLogin } = require('../middleware/validation');

// POST /api/auth/register - Inscription
router.post('/register', validateRegister, register);

// POST /api/auth/login - Connexion
router.post('/login', validateLogin, login);

// GET /api/auth/profile - Profil utilisateur (protégé)
router.get('/profile', authenticateToken, getProfile);

module.exports = router;
