const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

const obtenerFunciones = async (req, res) => {
  try {
    // Incluimos los datos de la película y la sala para poder ver sus nombres
    const funciones = await prisma.funcion.findMany({
      include: { pelicula: true, sala: true }
    });
    res.json(funciones);
  } catch (error) {
    res.status(500).json({ error: 'Error al obtener funciones', detalle: error.message });
  }
};

const crearFuncion = async (req, res) => {
  try {
    const { fecha_hora, precio_base, id_pelicula, id_sala } = req.body;
    const funcion = await prisma.funcion.create({
      data: {
        fecha_hora: new Date(fecha_hora), // Convertimos el texto a Fecha de Prisma
        precio_base: parseFloat(precio_base),
        id_pelicula: parseInt(id_pelicula),
        id_sala: parseInt(id_sala)
      }
    });
    res.json({ mensaje: 'Función creada', funcion });
  } catch (error) {
    res.status(500).json({ error: 'Error al crear función', detalle: error.message });
  }
};

const eliminarFuncion = async (req, res) => {
  try {
    const { id } = req.params;
    await prisma.funcion.delete({ where: { id_funcion: parseInt(id) } });
    res.json({ mensaje: 'Función eliminada' });
  } catch (error) {
    res.status(500).json({ error: 'Error al eliminar función', detalle: error.message });
  }
};

// Obtener asientos de la sala de una función y su estado de ocupación
const obtenerAsientosPorFuncion = async (req, res) => {
  try {
    const { id } = req.params;
    const funcion = await prisma.funcion.findUnique({
      where: { id_funcion: parseInt(id) },
      include: { sala: { include: { asientos: true } } }
    });

    if (!funcion) return res.status(404).json({ error: "Función no encontrada" });

    const boletosVendidos = await prisma.detalleBoleto.findMany({
      where: { boleto: { id_funcion: parseInt(id), estado: { not: "CANCELADO" } } },
      select: { id_asiento: true }
    });

    const idsOcupados = boletosVendidos.map(d => d.id_asiento);

    const asientosConEstado = funcion.sala.asientos.map(asiento => ({
      ...asiento,
      ocupado: idsOcupados.includes(asiento.id_asiento)
    }));

    // ¡CAMBIO CLAVE! Ahora devolvemos el precio base junto con los asientos
    res.json({
      precio_base: parseFloat(funcion.precio_base),
      asientos: asientosConEstado
    });
  } catch (error) {
    res.status(500).json({ error: "Error al obtener asientos", detalle: error.message });
  }
};

// Procesar la compra de boletos
const comprarBoletos = async (req, res) => {
  try {
    const { id } = req.params;
    const { asientos } = req.body; 
    const idFuncion = parseInt(id);

    // Buscamos el usuario
    const usuario = await prisma.usuario.findFirst();
    if (!usuario) return res.status(400).json({ error: "No hay usuarios en la base de datos" });

    // ¡CAMBIO CLAVE! Buscamos el precio real de la función en la base de datos por seguridad
    const funcionInfo = await prisma.funcion.findUnique({ where: { id_funcion: idFuncion } });
    const precioReal = parseFloat(funcionInfo.precio_base);
    const precioTotal = asientos.length * precioReal;

    const nuevoBoleto = await prisma.boleto.create({
      data: {
        codigo: `TKT-${Date.now()}`,
        precio_total: precioTotal,
        estado: "PAGADO",
        id_funcion: idFuncion,
        id_usuario: usuario.id_usuario,
        detalles: {
          create: asientos.map(id_asiento => ({
            precio_unitario: precioReal, // Usamos el precio real de la BD
            id_asiento: id_asiento
          }))
        }
      }
    });

    res.json({ mensaje: "Compra exitosa", boleto: nuevoBoleto });
  } catch (error) {
    res.status(500).json({ error: "Error al procesar la compra", detalle: error.message });
  }
};

module.exports = { 
  obtenerFunciones, 
  crearFuncion, 
  eliminarFuncion, 
  obtenerAsientosPorFuncion,
  comprarBoletos
};