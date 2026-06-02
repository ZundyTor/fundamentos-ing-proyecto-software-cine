import { useState, useEffect } from "react";
import { obtenerPeliculasAPI } from "../../services/api";
import { Clock, Star, Film, Calendar } from "lucide-react";
import PosterDinamico from "../../components/PosterDinamico";
import { useNavigate } from "react-router-dom";

const Cartelera = () => {
  const [peliculas, setPeliculas] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState(null);

const navigate = useNavigate();

  useEffect(() => {
    const cargarPeliculas = async () => {
      try {
        const datos = await obtenerPeliculasAPI();
        setPeliculas(datos);
      } catch (err) {
        setError("No se pudieron cargar las películas. Inténtalo más tarde.");
      } finally {
        setCargando(false);
      }
    };
    cargarPeliculas();
  }, []);

  if (cargando) return <h3 className="font-display" style={{ textAlign: "center", marginTop: "50px", fontSize: "2rem" }}>Cargando cartelera... 🍿</h3>;
  if (error) return <p style={{ color: "var(--primary)", textAlign: "center", marginTop: "50px" }}>{error}</p>;

  return (
    <div style={{ padding: "40px 20px" }}>
      <div style={{ maxWidth: "1200px", margin: "0 auto", marginBottom: "30px" }}>
        <p style={{ color: "var(--primary)", letterSpacing: "0.3em", textTransform: "uppercase", fontSize: "0.85rem", fontWeight: "bold" }}>
          Descubre
        </p>
        <h1 className="font-display" style={{ fontSize: "4rem", margin: "0" }}>
          Películas de la semana
        </h1>
      </div>

      {peliculas.length === 0 ? (
        <p style={{ textAlign: "center", color: "var(--muted-foreground)" }}>No hay películas disponibles en este momento.</p>
      ) : (
        <div className="movies-grid">
          {peliculas.map((pelicula) => (
            <div key={pelicula.id_pelicula} className="movie-card">
              
              {/* Póster dinámico */}
              <div className="movie-poster-placeholder">
                <div className="movie-badge">{pelicula.clasificacion}</div>
                {/* Aquí insertamos nuestro componente pasándole el título */}
                <PosterDinamico titulo={pelicula.titulo} />
              </div>

              <div className="movie-info">
                <h2 className="font-display" style={{ fontSize: "1.8rem", margin: "0", lineHeight: "1.1" }}>
                  {pelicula.titulo}
                </h2>
                
                <div style={{ display: "flex", justifyContent: "space-between", color: "var(--muted-foreground)", fontSize: "0.85rem", marginTop: "10px" }}>
                  <span style={{ display: "flex", alignItems: "center", gap: "4px" }}>
                    <Clock size={14} /> {pelicula.duracion} min
                  </span>
                  <span style={{ display: "flex", alignItems: "center", gap: "4px", color: "var(--gold)" }}>
                    <Star size={14} fill="currentColor" /> {pelicula.idioma}
                  </span>
                </div>
                
                <p style={{ fontSize: "0.9rem", color: "var(--muted-foreground)", marginTop: "15px", display: "-webkit-box", WebkitLineClamp: "3", WebkitBoxOrient: "vertical", overflow: "hidden" }}>
                  {pelicula.sinopsis || "Sin sinopsis disponible."}
                </p>

                {/* --- NUEVA SECCIÓN DE FUNCIONES (RELACIÓN 1:N) --- */}
                <div style={{ marginTop: "15px", borderTop: "1px solid var(--secondary)", paddingTop: "10px" }}>
                  <span style={{ display: "flex", alignItems: "center", gap: "5px", fontSize: "0.8rem", color: "var(--muted-foreground)", marginBottom: "8px" }}>
                    <Calendar size={12} /> Horarios disponibles
                  </span>
                  
                  <div style={{ display: "flex", flexWrap: "wrap", gap: "6px" }}>
                    {pelicula.funciones && pelicula.funciones.length > 0 ? (
                      pelicula.funciones.map((funcion) => {
                        // Formateamos la fecha que viene de PostgreSQL
                        const fecha = new Date(funcion.fecha_hora);
                        const horaFormateada = fecha.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
                        
                        return (
                          <button 
                            key={funcion.id_funcion} 
                            onClick={() => navigate(`/reserva/${funcion.id_funcion}`)}
                            style={{
                              background: "var(--secondary)",
                              color: "var(--muted-foreground)",
                              padding: "6px 12px",
                              borderRadius: "0.5rem",
                              fontSize: "0.8rem",
                              fontWeight: "bold",
                              border: "1px solid rgba(255,255,255,0.05)",
                              cursor: "pointer",
                              transition: "all 0.2s"
                            }}
                            onMouseOver={(e) => { e.currentTarget.style.color = "var(--primary)"; e.currentTarget.style.borderColor = "var(--primary)" }}
                            onMouseOut={(e) => { e.currentTarget.style.color = "var(--muted-foreground)"; e.currentTarget.style.borderColor = "rgba(255,255,255,0.05)" }}
                          >
                            {horaFormateada}
                          </button>
                        )
                      })
                    ) : (
                      <span style={{ fontSize: "0.75rem", color: "var(--primary)", fontStyle: "italic" }}>
                        Próximamente
                      </span>
                    )}
                  </div>
                </div>
                {/* ------------------------------------------------ */}

                <div style={{ marginTop: "auto", paddingTop: "15px" }}>
                   <button className="cineworld-btn" style={{ width: "100%", justifyContent: "center" }}>
                     Ver Detalles
                   </button>
                </div>
              </div>

            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Cartelera;