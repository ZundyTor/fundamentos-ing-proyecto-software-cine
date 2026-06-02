const express = require('express');
const router = express.Router();

const { obtenerSalas, crearSala, eliminarSala, generarAsientos } = require('../controllers/salas.controller');
const { verificarToken, verificarRol } = require('../middlewares/auth.middleware');

router.get('/', obtenerSalas);
router.post('/', verificarToken, verificarRol(['ADMINISTRADOR']), crearSala);
router.delete('/:id', verificarToken, verificarRol(['ADMINISTRADOR']), eliminarSala);

// NUEVA RUTA: Generar asientos
router.post('/:id/generar-asientos', verificarToken, verificarRol(['ADMINISTRADOR']), generarAsientos);

module.exports = router;