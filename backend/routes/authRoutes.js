const express = require('express');
const router = express.Router();
const { registerUser, loginUser } = require('../controllers/authController');

// POST /api/auth/register — Create a new user account
router.post('/register', registerUser);

// POST /api/auth/login — Authenticate and receive a JWT token
router.post('/login', loginUser);

module.exports = router;
