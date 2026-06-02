// cinema-backend/index.js
require('dotenv').config();
const express = require('express');
const cors = require('cors');

const app = express();
 
// Middlewares globales
app.use(cors()); // Permite peticiones desde el frontend (React)
app.use(express.json()); // Permite recibir datos en formato JSON

// Rutas (las iremos descomentando a medida que las creemos)
app.use('/api/auth', require('./routes/auth.routes'));
app.use('/api/peliculas', require('./routes/peliculas.routes'));
app.use('/api/funciones', require('./routes/funciones.routes'));
app.use('/api/salas', require('./routes/salas.routes'));
// app.use('/api/ventas', require('./routes/ventas.routes'));

// Ruta de prueba
app.get('/', (req, res) => {
  res.send('API del Sistema de Información Cinema funcionando correctamente 🎬');
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Servidor corriendo en el puerto ${PORT}`);
}); 