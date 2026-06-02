const API_URL = 'http://localhost:3000/api';

export const loginUsuario = async (correo, contrasena) => {
  try {
    const respuesta = await fetch(`${API_URL}/auth/login`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ correo, contrasena }),
    });

    const data = await respuesta.json();

    if (!respuesta.ok) {
      throw new Error(data.error || 'Error al iniciar sesión');
    }

    return data; // Retorna el token y los datos del usuario
  } catch (error) {
    throw error;
  }
};

// Nueva función para traer las películas (GET público) 
export const obtenerPeliculasAPI = async () => {
  try {
    const respuesta = await fetch(`${API_URL}/peliculas`);
    if (!respuesta.ok) {
      throw new Error("Error al obtener las películas");
    }
    return await respuesta.json();
  } catch (error) {
    console.error("Error en servicio obtenerPeliculasAPI:", error);
    throw error;
  }
};

// Crear una película (Requiere Token)
export const crearPeliculaAPI = async (datosPelicula, token) => {
  const respuesta = await fetch(`${API_URL}/peliculas`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "Authorization": `Bearer ${token}` // Enviamos el pase VIP
    },
    body: JSON.stringify(datosPelicula),
  });

  const data = await respuesta.json();
  if (!respuesta.ok) throw new Error(data.error || "Error al crear película");
  return data;
};

// Eliminar una película (Requiere Token)
export const eliminarPeliculaAPI = async (id, token) => {
  const respuesta = await fetch(`${API_URL}/peliculas/${id}`, {
    method: "DELETE",
    headers: {
      "Authorization": `Bearer ${token}`
    }
  });

  const data = await respuesta.json();
  if (!respuesta.ok) throw new Error(data.error || "Error al eliminar película");
  return data;
};

// Actualizar una película (Requiere Token)
export const actualizarPeliculaAPI = async (id, datosPelicula, token) => {
  const respuesta = await fetch(`${API_URL}/peliculas/${id}`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
      "Authorization": `Bearer ${token}`
    },
    body: JSON.stringify(datosPelicula),
  });

  const data = await respuesta.json();
  if (!respuesta.ok) throw new Error(data.error || "Error al actualizar película");
  return data;
};

export const obtenerFuncionesAPI = async () => {
  const respuesta = await fetch(`${API_URL}/funciones`);
  if (!respuesta.ok) throw new Error("Error al obtener funciones");
  return await respuesta.json();
};

export const crearFuncionAPI = async (datosFuncion, token) => {
  const respuesta = await fetch(`${API_URL}/funciones`, {
    method: "POST",
    headers: { "Content-Type": "application/json", "Authorization": `Bearer ${token}` },
    body: JSON.stringify(datosFuncion),
  });
  const data = await respuesta.json();
  if (!respuesta.ok) throw new Error(data.error || "Error al crear función");
  return data;
};

export const eliminarFuncionAPI = async (id, token) => {
  const respuesta = await fetch(`${API_URL}/funciones/${id}`, {
    method: "DELETE",
    headers: { "Authorization": `Bearer ${token}` }
  });
  const data = await respuesta.json();
  if (!respuesta.ok) throw new Error(data.error || "Error al eliminar función");
  return data;
};

// --- FUNCIONES PARA SALAS ---
export const obtenerSalasAPI = async () => {
  const respuesta = await fetch(`${API_URL}/salas`);
  if (!respuesta.ok) throw new Error("Error al obtener salas");
  return await respuesta.json();
};

export const crearSalaAPI = async (datosSala, token) => {
  const respuesta = await fetch(`${API_URL}/salas`, {
    method: "POST",
    headers: { "Content-Type": "application/json", "Authorization": `Bearer ${token}` },
    body: JSON.stringify(datosSala),
  });
  const data = await respuesta.json();
  if (!respuesta.ok) throw new Error(data.error || "Error al crear sala");
  return data;
};

export const eliminarSalaAPI = async (id, token) => {
  const respuesta = await fetch(`${API_URL}/salas/${id}`, {
    method: "DELETE",
    headers: { "Authorization": `Bearer ${token}` }
  });
  const data = await respuesta.json();
  if (!respuesta.ok) throw new Error(data.error || "Error al eliminar sala");
  return data;
};

export const generarAsientosAPI = async (idSala, filas, columnas, token) => {
  const respuesta = await fetch(`${API_URL}/salas/${idSala}/generar-asientos`, {
    method: "POST",
    headers: { "Content-Type": "application/json", "Authorization": `Bearer ${token}` },
    body: JSON.stringify({ filas, columnas }),
  });
  return await respuesta.json();
};

// --- FUNCIONES PARA RESERVAS Y ASIENTOS ---
export const obtenerAsientosPorFuncionAPI = async (idFuncion) => {
  const respuesta = await fetch(`${API_URL}/funciones/${idFuncion}/asientos`);
  if (!respuesta.ok) throw new Error("Error al obtener asientos");
  return await respuesta.json();
};

export const comprarBoletosAPI = async (idFuncion, asientos) => {
  const respuesta = await fetch(`${API_URL}/funciones/${idFuncion}/comprar`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ asientos }),
  });
  const data = await respuesta.json();
  if (!respuesta.ok) throw new Error(data.error || "Error al procesar la compra");
  return data;
};