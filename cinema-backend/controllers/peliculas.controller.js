const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

// Obtener todas las películas (R - Read)
const obtenerPeliculas = async (req, res) => {
  try {
    const peliculas = await prisma.pelicula.findMany({
      // ¡Aquí está la magia! Le decimos a Prisma que traiga la relación
      include: {
        funciones: true 
      }
    });
    res.json(peliculas);
  } catch (error) {
    res.status(500).json({ error: 'Error al obtener las películas', detalle: error.message });
  }
};

// Crear una nueva película (Protegido - Solo Admin)
const crearPelicula = async (req, res) => {
  // Ajusta estos campos si tu modelo en schema.prisma tiene nombres diferentes
  const { titulo, sinopsis, duracion, genero, clasificacion, idioma } = req.body;

  try {
    const nuevaPelicula = await prisma.pelicula.create({
      data: {
        titulo,
        sinopsis,
        duracion, // Asegúrate de enviarlo como número en Postman (ej. 120)
        clasificacion,
        idioma
      }
    });
    res.status(201).json({ mensaje: 'Película creada con éxito', pelicula: nuevaPelicula });
  } catch (error) {
    res.status(500).json({ error: 'Error al crear la película', detalle: error.message });
  }
};

// Actualizar una película existente (U - Update)
const actualizarPelicula = async (req, res) => {
  const { id } = req.params;
  const { titulo, sinopsis, duracion, clasificacion, idioma } = req.body;

  try {
    const peliculaActualizada = await prisma.pelicula.update({
      where: { id_pelicula: parseInt(id) }, // Prisma exige que el ID sea un número entero
      data: {
        titulo,
        sinopsis,
        duracion,
        clasificacion,
        idioma
      }
    });
    res.json({ mensaje: 'Película actualizada con éxito', pelicula: peliculaActualizada }); 
  } catch (error) {
    // Si Prisma no encuentra el ID, arrojará un error específico
    if (error.code === 'P2025') {
      return res.status(404).json({ error: 'Película no encontrada' });
    }
    res.status(500).json({ error: 'Error al actualizar la película', detalle: error.message });
  }
};

// Eliminar una película (D - Delete)
const eliminarPelicula = async (req, res) => {
  const { id } = req.params;

  try {
    await prisma.pelicula.delete({
      where: { id_pelicula: parseInt(id) }
    });
    res.json({ mensaje: 'Película eliminada correctamente' });
  } catch (error) {
    if (error.code === 'P2025') {
      return res.status(404).json({ error: 'Película no encontrada' });
    }
    res.status(500).json({ error: 'Error al eliminar la película', detalle: error.message });
  }
};

module.exports = { obtenerPeliculas, crearPelicula, actualizarPelicula, eliminarPelicula };