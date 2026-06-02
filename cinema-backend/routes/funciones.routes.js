const express = require('express');
const router = express.Router();

// Importamos TODAS las funciones del controlador correctamente
const { 
  obtenerFunciones, 
  crearFuncion, 
  eliminarFuncion, 
  obtenerAsientosPorFuncion,
  comprarBoletos 
} = require('../controllers/funciones.controller');

const { verificarToken, verificarRol } = require('../middlewares/auth.middleware');

// Rutas públicas
router.get('/', obtenerFunciones);
router.get('/:id/asientos', obtenerAsientosPorFuncion); // <-- Llamada corregida

// Rutas protegidas (Solo Administrador)
router.post('/', verificarToken, verificarRol(['ADMINISTRADOR']), crearFuncion);
router.delete('/:id', verificarToken, verificarRol(['ADMINISTRADOR']), eliminarFuncion);
router.post('/:id/comprar', comprarBoletos);

module.exports = router;