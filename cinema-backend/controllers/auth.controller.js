const { PrismaClient } = require('@prisma/client');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');

// Instanciamos Prisma pasándole el adaptador, tal como pide la v7
const prisma = new PrismaClient(); 

const login = async (req, res) => {
  const { correo, contrasena } = req.body;

  try {
    // 1. Buscar al usuario
    const usuario = await prisma.usuario.findUnique({ where: { correo } });
    if (!usuario) {
      return res.status(404).json({ error: 'Usuario no encontrado' });
    }

    // 2. Verificar contraseña (asumiendo que las encriptarás al crearlas con bcrypt)
    // Para pruebas rápidas sin encriptar, usa: if (contrasena !== usuario.contrasena)
    const passwordValida = await bcrypt.compare(contrasena, usuario.contrasena);
    if (!passwordValida) {
      return res.status(401).json({ error: 'Contraseña incorrecta' });
    }

    // 3. Generar el JWT
    const token = jwt.sign(
      { id_usuario: usuario.id_usuario, rol: usuario.rol },
      process.env.JWT_SECRET,
      { expiresIn: '8h' }
    );

    res.json({
      mensaje: 'Login exitoso',
      token,
      usuario: { nombre: usuario.nombre, rol: usuario.rol }
    });

  } catch (error) {
    res.status(500).json({ error: 'Error en el servidor', detalle: error.message });
  }
};

const registro = async (req, res) => {
  const { nombre, apellido, correo, contrasena, rol } = req.body;

  try {
    // Verificar si el correo ya existe
    const usuarioExistente = await prisma.usuario.findUnique({ where: { correo } });
    if (usuarioExistente) {
      return res.status(400).json({ error: 'El correo ya está registrado' });
    }

    // Encriptar la contraseña (salting con 10 rondas)
    const salt = await bcrypt.genSalt(10);
    const contrasenaEncriptada = await bcrypt.hash(contrasena, salt);

    // Crear el usuario en PostgreSQL
    const nuevoUsuario = await prisma.usuario.create({
      data: {
        nombre,
        apellido,
        correo,
        contrasena: contrasenaEncriptada,
        rol // 'ADMINISTRADOR', 'OPERARIO' o 'CLIENTE'
      }
    });

    res.status(201).json({ mensaje: 'Usuario creado exitosamente', usuario: nuevoUsuario.correo });
  } catch (error) {
    res.status(500).json({ error: 'Error al crear usuario', detalle: error.message });
  }
};

// Actualiza tu module.exports para incluir registro
module.exports = { login, registro }