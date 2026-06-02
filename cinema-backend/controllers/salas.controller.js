const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

const obtenerSalas = async (req, res) => {
  try {
    const salas = await prisma.sala.findMany();
    res.json(salas);
  } catch (error) {
    res.status(500).json({ error: 'Error al obtener salas', detalle: error.message });
  }
};

const crearSala = async (req, res) => {
  try {
    const { nombre, tipo_sala, capacidad } = req.body;
    const sala = await prisma.sala.create({
      data: {
        nombre,
        tipo_sala,
        capacidad: parseInt(capacidad)
      }
    });
    res.json({ mensaje: 'Sala creada', sala });
  } catch (error) {
    res.status(500).json({ error: 'Error al crear sala', detalle: error.message });
  }
};

const eliminarSala = async (req, res) => {
  try {
    const { id } = req.params;
    await prisma.sala.delete({ where: { id_sala: parseInt(id) } });
    res.json({ mensaje: 'Sala eliminada' });
  } catch (error) {
    res.status(500).json({ error: 'Error al eliminar sala', detalle: error.message });
  }
};

// Generar asientos automáticamente para una sala
const generarAsientos = async (req, res) => {
  try {
    const { id } = req.params;
    const { filas, columnas } = req.body; // Ej: 5 filas, 10 columnas = 50 asientos

    const idSala = parseInt(id);

    // 1. Verificamos que la sala exista
    const sala = await prisma.sala.findUnique({ where: { id_sala: idSala } });
    if (!sala) return res.status(404).json({ error: "Sala no encontrada" });

    // 2. Verificamos si ya tiene asientos para no duplicarlos
    const asientosExistentes = await prisma.asiento.count({ where: { id_sala: idSala } });
    if (asientosExistentes > 0) {
      return res.status(400).json({ error: "Esta sala ya tiene asientos generados." });
    }

    // 3. Generamos el arreglo de asientos
    const alfabeto = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
    const nuevosAsientos = [];

    for (let i = 0; i < filas; i++) {
      const letraFila = alfabeto[i % alfabeto.length]; // A, B, C...
      for (let j = 1; j <= columnas; j++) {
        nuevosAsientos.push({
          fila: letraFila,
          numero: j.toString(),
          tipo: sala.tipo_sala === "VIP" ? "VIP" : "GENERAL",
          id_sala: idSala
        });
      }
    }

    // 4. Insertamos todos los asientos de golpe con createMany
    const resultado = await prisma.asiento.createMany({
      data: nuevosAsientos
    });

    res.json({ mensaje: `Se generaron ${resultado.count} asientos exitosamente.` });
  } catch (error) {
    res.status(500).json({ error: 'Error al generar asientos', detalle: error.message });
  }
};

module.exports = { obtenerSalas, crearSala, eliminarSala, generarAsientos };