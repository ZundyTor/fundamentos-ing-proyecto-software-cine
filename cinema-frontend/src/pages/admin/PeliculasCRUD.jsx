import { useState, useEffect } from "react";
import { 
  obtenerPeliculasAPI, crearPeliculaAPI, eliminarPeliculaAPI, actualizarPeliculaAPI,
  obtenerFuncionesAPI, crearFuncionAPI, eliminarFuncionAPI,
  obtenerSalasAPI, crearSalaAPI, eliminarSalaAPI, generarAsientosAPI // Nuevas importaciones
} from "../../services/api";
import { Edit2, Trash2, Plus, Save, X, Film, CalendarDays, Projector } from "lucide-react";

const PeliculasCRUD = () => {
  const [tabActivo, setTabActivo] = useState("peliculas"); // 'peliculas', 'funciones' o 'salas'
  const [peliculas, setPeliculas] = useState([]);
  const [funciones, setFunciones] = useState([]);
  const [salas, setSalas] = useState([]); // Nuevo estado para salas
  
  const [formPelicula, setFormPelicula] = useState({ titulo: "", sinopsis: "", duracion: "", clasificacion: "", idioma: "" });
  const [formFuncion, setFormFuncion] = useState({ fecha_hora: "", precio_base: "", id_pelicula: "", id_sala: "" });
  const [formSala, setFormSala] = useState({ nombre: "", tipo_sala: "", capacidad: "" }); // Formulario para salas
  
  const [mensaje, setMensaje] = useState("");
  const [editandoId, setEditandoId] = useState(null);

  const cargarDatos = async () => {
    try {
      const [datosPeliculas, datosFunciones, datosSalas] = await Promise.all([
        obtenerPeliculasAPI(),
        obtenerFuncionesAPI(),
        obtenerSalasAPI()
      ]);
      setPeliculas(datosPeliculas);
      setFunciones(datosFunciones);
      setSalas(datosSalas);
    } catch (error) {
      console.error("Error al cargar:", error);
    }
  };

  useEffect(() => { cargarDatos(); }, []);

  const mostrarMensaje = (texto, esError = false) => {
    setMensaje({ texto, esError });
    setTimeout(() => setMensaje(""), 4000);
  };

  // --- LÓGICA DE PELÍCULAS ---
  const manejarEnvioPelicula = async (e) => {
    e.preventDefault();
    const token = localStorage.getItem("token");
    try {
      const datosAEnviar = { ...formPelicula, duracion: parseInt(formPelicula.duracion) };
      if (editandoId) {
        await actualizarPeliculaAPI(editandoId, datosAEnviar, token);
        mostrarMensaje("Película actualizada con éxito");
      } else {
        await crearPeliculaAPI(datosAEnviar, token);
        mostrarMensaje("Película agregada con éxito");
      }
      setFormPelicula({ titulo: "", sinopsis: "", duracion: "", clasificacion: "", idioma: "" });
      setEditandoId(null);
      cargarDatos(); 
    } catch (error) { mostrarMensaje(`Error: ${error.message}`, true); }
  };

  const manejarEliminarPelicula = async (id) => {
    if (!window.confirm("¿Seguro que deseas eliminar esta película? Se borrarán sus funciones asociadas.")) return;
    try {
      await eliminarPeliculaAPI(id, localStorage.getItem("token"));
      mostrarMensaje("Película eliminada");
      cargarDatos();
    } catch (error) { mostrarMensaje(`Error: ${error.message}`, true); }
  };

  // --- LÓGICA DE FUNCIONES ---
  const manejarEnvioFuncion = async (e) => {
    e.preventDefault();
    const token = localStorage.getItem("token");
    try {
      await crearFuncionAPI(formFuncion, token);
      mostrarMensaje("Horario agregado con éxito");
      setFormFuncion({ ...formFuncion, fecha_hora: "" });
      cargarDatos(); 
    } catch (error) { mostrarMensaje(`Error: ${error.message}`, true); }
  };

  const manejarEliminarFuncion = async (id) => {
    if (!window.confirm("¿Seguro que deseas eliminar este horario?")) return;
    try {
      await eliminarFuncionAPI(id, localStorage.getItem("token"));
      mostrarMensaje("Horario eliminado");
      cargarDatos();
    } catch (error) { mostrarMensaje(`Error: ${error.message}`, true); }
  };

  // --- LÓGICA DE SALAS ---
  const manejarEnvioSala = async (e) => {
    e.preventDefault();
    const token = localStorage.getItem("token");
    try {
      await crearSalaAPI(formSala, token);
      mostrarMensaje("Sala creada con éxito");
      setFormSala({ nombre: "", tipo_sala: "", capacidad: "" });
      cargarDatos(); 
    } catch (error) { mostrarMensaje(`Error: ${error.message}`, true); }
  };

  const manejarEliminarSala = async (id) => {
    if (!window.confirm("¿Seguro que deseas eliminar esta sala? Afectará a los horarios programados en ella.")) return;
    try {
      await eliminarSalaAPI(id, localStorage.getItem("token"));
      mostrarMensaje("Sala eliminada");
      cargarDatos();
    } catch (error) { mostrarMensaje(`Error: ${error.message}`, true); }
  };

  // ESTILOS
  const inputStyle = { padding: '10px 15px', borderRadius: '0.5rem', border: '1px solid var(--secondary)', backgroundColor: 'rgba(255,255,255,0.05)', color: 'var(--foreground)', outline: 'none', fontSize: '0.95rem', width: '100%' };
  const tabStyle = (activo) => ({ padding: '10px 20px', borderRadius: '0.5rem', border: 'none', background: activo ? 'var(--gradient-red)' : 'var(--secondary)', color: activo ? 'white' : 'var(--muted-foreground)', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '8px', fontWeight: 'bold' });
  const optionStyle = { background: '#1a1a2e', color: '#ffffff' }; // SOLUCIÓN: Color oscuro fijo para las opciones

  return (
    <div style={{ padding: "40px 20px", maxWidth: "1000px", margin: "0 auto" }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '30px' }}>
        <h1 className="font-display" style={{ fontSize: "3rem", margin: 0, display: 'flex', gap: '15px', alignItems: 'center' }}>
          <Film color="var(--primary)" size={32} /> Panel de Administración
        </h1>
        
        {/* Selector de Pestañas actualizados */}
        <div style={{ display: 'flex', gap: '10px' }}>
          <button onClick={() => setTabActivo('peliculas')} style={tabStyle(tabActivo === 'peliculas')}>
            <Film size={18} /> Películas
          </button>
          <button onClick={() => setTabActivo('salas')} style={tabStyle(tabActivo === 'salas')}>
            <Projector size={18} /> Salas
          </button>
          <button onClick={() => setTabActivo('funciones')} style={tabStyle(tabActivo === 'funciones')}>
            <CalendarDays size={18} /> Horarios
          </button>
        </div>
      </div>
      
      {mensaje && (
        <div style={{ padding: "15px", backgroundColor: mensaje.esError ? 'rgba(220, 53, 69, 0.1)' : 'rgba(40, 167, 69, 0.1)', color: mensaje.esError ? '#ff4d4d' : '#4dff88', border: `1px solid ${mensaje.esError ? 'rgba(220, 53, 69, 0.3)' : 'rgba(40, 167, 69, 0.3)'}`, borderRadius: "8px", marginBottom: "20px" }}>
          {mensaje.texto}
        </div>
      )}

      {/* ===================== PESTAÑA DE PELÍCULAS ===================== */}
      {tabActivo === 'peliculas' && (
        <>
          <div style={{ backgroundColor: "var(--card)", padding: "25px", borderRadius: "1rem", boxShadow: "var(--shadow-card)", marginBottom: "40px", border: editandoId ? "1px solid var(--gold)" : "1px solid transparent" }}>
            <h2 className="font-display" style={{ fontSize: "2rem", marginBottom: "20px", color: editandoId ? 'var(--gold)' : 'var(--foreground)' }}>
              {editandoId ? "Editar Película" : "Nueva Película"}
            </h2>
            <form onSubmit={manejarEnvioPelicula} style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "15px" }}>
              <input type="text" name="titulo" placeholder="Título de la película" value={formPelicula.titulo} onChange={(e) => setFormPelicula({...formPelicula, titulo: e.target.value})} required style={{...inputStyle, gridColumn: 'span 2'}} />
              <textarea name="sinopsis" placeholder="Sinopsis..." value={formPelicula.sinopsis} onChange={(e) => setFormPelicula({...formPelicula, sinopsis: e.target.value})} required style={{...inputStyle, gridColumn: 'span 2', minHeight: '80px', resize: 'vertical'}} />
              <input type="number" name="duracion" placeholder="Duración (minutos)" value={formPelicula.duracion} onChange={(e) => setFormPelicula({...formPelicula, duracion: e.target.value})} required style={inputStyle} />
              <input type="text" name="clasificacion" placeholder="Clasificación (Ej: B15)" value={formPelicula.clasificacion} onChange={(e) => setFormPelicula({...formPelicula, clasificacion: e.target.value})} required style={inputStyle} />
              <input type="text" name="idioma" placeholder="Idioma (Ej: Español, Inglés)" value={formPelicula.idioma} onChange={(e) => setFormPelicula({...formPelicula, idioma: e.target.value})} required style={{...inputStyle, gridColumn: 'span 2'}} />
              
              <div style={{ gridColumn: 'span 2', display: "flex", gap: "15px", marginTop: "10px" }}>
                <button type="submit" className="cineworld-btn" style={{ flex: 1, justifyContent: 'center', background: editandoId ? 'var(--gold)' : 'var(--gradient-red)', color: editandoId ? 'var(--background)' : 'white' }}>
                  {editandoId ? <><Save size={18} /> Actualizar</> : <><Plus size={18} /> Guardar Película</>}
                </button>
                {editandoId && (
                  <button type="button" onClick={() => { setFormPelicula({ titulo: "", sinopsis: "", duracion: "", clasificacion: "", idioma: "" }); setEditandoId(null); }} className="cineworld-btn cineworld-btn-secondary" style={{ flex: 1, justifyContent: 'center' }}>
                    <X size={18} /> Cancelar
                  </button>
                )}
              </div>
            </form>
          </div>

          <h2 className="font-display" style={{ fontSize: "2rem", marginBottom: "20px" }}>Películas Registradas</h2>
          <div style={{ backgroundColor: "var(--card)", borderRadius: "1rem", overflow: "hidden", boxShadow: "var(--shadow-card)" }}>
            <ul style={{ listStyle: "none", padding: 0, margin: 0 }}>
              {peliculas.map((pelicula) => (
                <li key={pelicula.id_pelicula} style={{ borderBottom: "1px solid var(--secondary)", padding: "20px", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                  <div>
                    <strong style={{ fontSize: "1.1rem", display: "block", marginBottom: "5px" }}>{pelicula.titulo}</strong>
                    <span style={{ fontSize: "0.85rem", color: "var(--muted-foreground)" }}>{pelicula.duracion} min • {pelicula.idioma}</span>
                  </div>
                  <div style={{ display: "flex", gap: "10px" }}>
                    <button onClick={() => { setFormPelicula(pelicula); setEditandoId(pelicula.id_pelicula); window.scrollTo(0,0); }} style={{ background: "rgba(255, 255, 255, 0.1)", color: "var(--gold)", border: "none", padding: "8px", borderRadius: "8px", cursor: "pointer" }}><Edit2 size={18} /></button>
                    <button onClick={() => manejarEliminarPelicula(pelicula.id_pelicula)} style={{ background: "rgba(220, 53, 69, 0.15)", color: "#ff4d4d", border: "none", padding: "8px", borderRadius: "8px", cursor: "pointer" }}><Trash2 size={18} /></button>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </>
      )}

      {/* ===================== PESTAÑA DE SALAS ===================== */}
      {tabActivo === 'salas' && (
        <>
          <div style={{ backgroundColor: "var(--card)", padding: "25px", borderRadius: "1rem", boxShadow: "var(--shadow-card)", marginBottom: "40px" }}>
            <h2 className="font-display" style={{ fontSize: "2rem", marginBottom: "20px" }}>Registrar Nueva Sala</h2>
            <form onSubmit={manejarEnvioSala} style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "15px" }}>
              <div style={{ gridColumn: 'span 2' }}>
                <label style={{ display: 'block', fontSize: '0.85rem', color: 'var(--muted-foreground)', marginBottom: '5px' }}>Nombre de la Sala</label>
                <input type="text" placeholder="Ej: Sala VIP, Sala 1..." required value={formSala.nombre} onChange={(e) => setFormSala({...formSala, nombre: e.target.value})} style={inputStyle} />
              </div>
              <div>
                <label style={{ display: 'block', fontSize: '0.85rem', color: 'var(--muted-foreground)', marginBottom: '5px' }}>Tipo de Sala</label>
                <input type="text" placeholder="Ej: 2D, 3D, IMAX" required value={formSala.tipo_sala} onChange={(e) => setFormSala({...formSala, tipo_sala: e.target.value})} style={inputStyle} />
              </div>
              <div>
                <label style={{ display: 'block', fontSize: '0.85rem', color: 'var(--muted-foreground)', marginBottom: '5px' }}>Capacidad (Asientos)</label>
                <input type="number" placeholder="Ej: 50" required value={formSala.capacidad} onChange={(e) => setFormSala({...formSala, capacidad: e.target.value})} style={inputStyle} />
              </div>
              <div style={{ gridColumn: 'span 2', display: "flex", marginTop: "10px" }}>
                <button type="submit" className="cineworld-btn" style={{ width: '100%', justifyContent: 'center' }}>
                  <Plus size={18} /> Guardar Sala
                </button>
              </div>
            </form>
          </div>

          <h2 className="font-display" style={{ fontSize: "2rem", marginBottom: "20px" }}>Salas Registradas</h2>
          <div style={{ backgroundColor: "var(--card)", borderRadius: "1rem", overflow: "hidden", boxShadow: "var(--shadow-card)" }}>
            <ul style={{ listStyle: "none", padding: 0, margin: 0 }}>
              {salas.map((sala) => (
                <li key={sala.id_sala} style={{ borderBottom: "1px solid var(--secondary)", padding: "20px", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                  <div>
                    <strong style={{ fontSize: "1.1rem", display: "block", marginBottom: "5px" }}>{sala.nombre}</strong>
                    <span style={{ fontSize: "0.85rem", color: "var(--muted-foreground)" }}>{sala.tipo_sala} • {sala.capacidad} Asientos Máx</span>
                  </div>
                  
                  <div style={{ display: "flex", gap: "10px" }}>
                    {/* NUEVO BOTÓN: Generar Asientos */}
                    <button 
                      onClick={async () => {
                        const token = localStorage.getItem("token");
                        // Calculamos un grid cuadrado aproximado (ej: si capacidad es 50, hacemos 5 filas de 10)
                        // Para simplificar la demo, haremos 5 filas fijas, y las columnas dependerán de la capacidad
                        const filas = 5;
                        const columnas = Math.ceil(sala.capacidad / filas);
                        
                        try {
                          // Importa generarAsientosAPI en la parte superior si no lo has hecho
                          const res = await generarAsientosAPI(sala.id_sala, filas, columnas, token);
                          mostrarMensaje(res.mensaje);
                        } catch (error) {
                          mostrarMensaje(error.message, true);
                        }
                      }} 
                      style={{ background: "rgba(40, 167, 69, 0.15)", color: "#4dff88", border: "none", padding: "8px 15px", borderRadius: "8px", cursor: "pointer", fontSize: "0.85rem", fontWeight: "bold" }}
                      title="Autogenerar asientos en la base de datos"
                    >
                      Generar Grid
                    </button>

                    <button onClick={() => manejarEliminarSala(sala.id_sala)} style={{ background: "rgba(220, 53, 69, 0.15)", color: "#ff4d4d", border: "none", padding: "8px", borderRadius: "8px", cursor: "pointer" }}>
                      <Trash2 size={18} />
                    </button>
                  </div>
                </li>
              ))}
              {salas.length === 0 && <li style={{ padding: "30px", textAlign: "center", color: "var(--muted-foreground)" }}>No hay salas creadas.</li>}
            </ul>
          </div>
        </>
      )}

      {/* ===================== PESTAÑA DE HORARIOS ===================== */}
      {tabActivo === 'funciones' && (
        <>
          <div style={{ backgroundColor: "var(--card)", padding: "25px", borderRadius: "1rem", boxShadow: "var(--shadow-card)", marginBottom: "40px" }}>
            <h2 className="font-display" style={{ fontSize: "2rem", marginBottom: "20px" }}>Agregar Nuevo Horario</h2>
            <form onSubmit={manejarEnvioFuncion} style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "15px" }}>
              
              <div style={{ gridColumn: 'span 2' }}>
                <label style={{ display: 'block', fontSize: '0.85rem', color: 'var(--muted-foreground)', marginBottom: '5px' }}>Seleccionar Película</label>
                {/* APLICAMOS LA SOLUCIÓN DEL COLOR AQUÍ (optionStyle) */}
                <select required value={formFuncion.id_pelicula} onChange={(e) => setFormFuncion({...formFuncion, id_pelicula: e.target.value})} style={inputStyle}>
                  <option value="" style={optionStyle}>-- Elige una película --</option>
                  {peliculas.map(p => <option key={p.id_pelicula} value={p.id_pelicula} style={optionStyle}>{p.titulo}</option>)}
                </select>
              </div>

              {/* NUEVO CAMPO: SELECCIÓN DE SALA */}
              <div style={{ gridColumn: 'span 2' }}>
                <label style={{ display: 'block', fontSize: '0.85rem', color: 'var(--muted-foreground)', marginBottom: '5px' }}>Seleccionar Sala</label>
                <select required value={formFuncion.id_sala} onChange={(e) => setFormFuncion({...formFuncion, id_sala: e.target.value})} style={inputStyle}>
                  <option value="" style={optionStyle}>-- Elige la sala de proyección --</option>
                  {salas.map(s => <option key={s.id_sala} value={s.id_sala} style={optionStyle}>{s.nombre} ({s.tipo_sala})</option>)}
                </select>
              </div>

              <div>
                <label style={{ display: 'block', fontSize: '0.85rem', color: 'var(--muted-foreground)', marginBottom: '5px' }}>Fecha y Hora</label>
                <input type="datetime-local" required value={formFuncion.fecha_hora} onChange={(e) => setFormFuncion({...formFuncion, fecha_hora: e.target.value})} style={inputStyle} />
              </div>

              <div>
                <label style={{ display: 'block', fontSize: '0.85rem', color: 'var(--muted-foreground)', marginBottom: '5px' }}>Precio Base ($)</label>
                <input type="number" placeholder="Ej: 15000" required value={formFuncion.precio_base} onChange={(e) => setFormFuncion({...formFuncion, precio_base: e.target.value})} style={inputStyle} />
              </div>

              <div style={{ gridColumn: 'span 2', display: "flex", marginTop: "10px" }}>
                <button type="submit" className="cineworld-btn" style={{ width: '100%', justifyContent: 'center' }}>
                  <Plus size={18} /> Guardar Horario
                </button>
              </div>
            </form>
          </div>

          <h2 className="font-display" style={{ fontSize: "2rem", marginBottom: "20px" }}>Horarios Programados</h2>
          <div style={{ backgroundColor: "var(--card)", borderRadius: "1rem", overflow: "hidden", boxShadow: "var(--shadow-card)" }}>
            <ul style={{ listStyle: "none", padding: 0, margin: 0 }}>
              {funciones.map((funcion) => {
                const fecha = new Date(funcion.fecha_hora).toLocaleString();
                return (
                  <li key={funcion.id_funcion} style={{ borderBottom: "1px solid var(--secondary)", padding: "20px", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                    <div>
                      <strong style={{ fontSize: "1.1rem", display: "block", marginBottom: "5px" }}>{funcion.pelicula?.titulo}</strong>
                      <span style={{ fontSize: "0.85rem", color: "var(--muted-foreground)", background: "var(--secondary)", padding: "4px 8px", borderRadius: "6px" }}>
                        {fecha} — {funcion.sala?.nombre}
                      </span>
                      <span style={{ fontSize: "0.85rem", color: "var(--gold)", marginLeft: "10px" }}>${funcion.precio_base}</span>
                    </div>
                    <button onClick={() => manejarEliminarFuncion(funcion.id_funcion)} style={{ background: "rgba(220, 53, 69, 0.15)", color: "#ff4d4d", border: "none", padding: "8px", borderRadius: "8px", cursor: "pointer" }}><Trash2 size={18} /></button>
                  </li>
                );
              })}
              {funciones.length === 0 && <li style={{ padding: "30px", textAlign: "center", color: "var(--muted-foreground)" }}>No hay horarios programados.</li>}
            </ul>
          </div>
        </>
      )}
    </div>
  );
};

export default PeliculasCRUD;