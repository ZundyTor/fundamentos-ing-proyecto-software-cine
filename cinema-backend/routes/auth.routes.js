const express = require('express');
const router = express.Router();
const { login, registro } = require('../controllers/auth.controller');

// Definir los endpoints
router.post('/login', login);
router.post('/registro', registro); // Usaremos este para crear tu primer admin

module.exports = router;