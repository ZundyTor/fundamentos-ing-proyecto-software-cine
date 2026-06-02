const jwt = require('jsonwebtoken');

// 1. Verifica que el usuario esté logueado (tenga un token válido)
const verificarToken = (req, res, next) => {
  // El token suele venir en los headers como "Bearer <token>"
  const authHeader = req.headers['authorization'];
  
  if (!authHeader) {
    return res.status(403).json({ error: 'No se proporcionó un token de seguridad' });
  }

  try {
    const token = authHeader.split(' ')[1]; 
    const decodificado = jwt.verify(token, process.env.JWT_SECRET);
    
    // Guardamos la info del usuario en la request para usarla en los controladores
    req.usuario = decodificado; 
    next();
  } catch (error) {
    return res.status(401).json({ error: 'Token inválido o expirado' });
  }
};

// 2. Verifica si el usuario tiene el rol adecuado para la acción
const verificarRol = (rolesPermitidos) => {
  return (req, res, next) => {
    if (!req.usuario || !rolesPermitidos.includes(req.usuario.rol)) {
      return res.status(403).json({ error: 'Acceso denegado: No tienes los permisos necesarios' });
    }
    next();
  };
};

module.exports = { verificarToken, verificarRol };