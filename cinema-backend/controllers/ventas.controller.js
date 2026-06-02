const { PrismaClient } = require('@prisma/client');

const prisma = new PrismaClient(); 

const generarVentaBoleto = async (req, res) => {
  const { id_usuario, id_funcion, asientosSeleccionados, tipo_pago } = req.body;

  try {
    // Iniciamos una transacción atómica
    const resultado = await prisma.$transaction(async (tx) => {
      
      // 1. Verificar disponibilidad de cada asiento para ESTA función específica
      // Buscamos si ya existe un DetalleBoleto para la función y los asientos seleccionados
      const asientosOcupados = await tx.detalleBoleto.findMany({
        where: {
          id_asiento: { in: asientosSeleccionados },
          boleto: { id_funcion: id_funcion, estado: { in: ['PAGADO', 'RESERVADO'] } }
        }
      });

      if (asientosOcupados.length > 0) {
        throw new Error('Uno o más asientos seleccionados ya están ocupados.');
      }

      // 2. Calcular precio (aquí se podría añadir lógica de tarifas)
      const funcion = await tx.funcion.findUnique({ where: { id_funcion } });
      const precioTotal = funcion.precio_base * asientosSeleccionados.length;

      // 3. Crear el Boleto y sus Detalles
      const nuevoBoleto = await tx.boleto.create({
        data: {
          codigo: `TKT-${Date.now()}`, // Generación de código simple
          precio_total: precioTotal,
          estado: 'PAGADO',
          id_funcion: id_funcion,
          id_usuario: id_usuario,
          detalles: {
            create: asientosSeleccionados.map(id_asiento => ({
              precio_unitario: funcion.precio_base,
              id_asiento: id_asiento
            }))
          }
        }
      });

      // 4. Registrar la Venta
      const nuevaVenta = await tx.venta.create({
        data: {
          tipo_pago: tipo_pago,
          total: precioTotal,
          id_usuario: id_usuario,
          id_boleto: nuevoBoleto.id_boleto
        }
      });

      return { boleto: nuevoBoleto, venta: nuevaVenta };
    });

    res.status(201).json({ mensaje: 'Venta exitosa', datos: resultado });

  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

module.exports = { generarVentaBoleto };