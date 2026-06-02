const express = require('express');
const router = express.Router();
const { 
  obtenerPeliculas, 
  crearPelicula, 
  actualizarPelicula, 
  eliminarPelicula 
} = require('../controllers/peliculas.controller');
const { verificarToken, verificarRol } = require('../middlewares/auth.middleware');

// Rutas Públicas
router.get('/', obtenerPeliculas);

// Rutas Protegidas (Solo Administrador)
router.post('/', verificarToken, verificarRol(['ADMINISTRADOR']), crearPelicula);

// :id es un parámetro dinámico. Ejemplo: /api/peliculas/1
router.put('/:id', verificarToken, verificarRol(['ADMINISTRADOR']), actualizarPelicula);
router.delete('/:id', verificarToken, verificarRol(['ADMINISTRADOR']), eliminarPelicula);

module.exports = router;