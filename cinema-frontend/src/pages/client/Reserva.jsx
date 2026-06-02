import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { obtenerAsientosPorFuncionAPI, comprarBoletosAPI } from "../../services/api"; 
import { Armchair, ChevronLeft, Info, CheckCircle2 } from "lucide-react";

const Reserva = () => {
  const { idFuncion } = useParams();
  const navigate = useNavigate();
  const [asientos, setAsientos] = useState([]);
  const [seleccionados, setSeleccionados] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [procesando, setProcesando] = useState(false);
  const [compraExitosa, setCompraExitosa] = useState(false);
  
  // Estado para el precio dinámico
  const [precioPorBoleto, setPrecioPorBoleto] = useState(0);

  useEffect(() => {
    const cargarDatos = async () => {
      try {
        const data = await obtenerAsientosPorFuncionAPI(idFuncion);
        setPrecioPorBoleto(data.precio_base); // Tomamos el precio real de la BD
        setAsientos(data.asientos);
      } catch (e) { 
        console.error("Error al cargar asientos:", e); 
      } finally { 
        setCargando(false); 
      }
    };
    cargarDatos();
  }, [idFuncion]);

  // Esta era la función que faltaba: Permite seleccionar y deseleccionar asientos
  const toggleAsiento = (id) => {
    if (seleccionados.includes(id)) {
      setSeleccionados(seleccionados.filter(a => a !== id));
    } else {
      setSeleccionados([...seleccionados, id]);
    }
  };

  // Esta también faltaba: Envía la compra al backend
  const manejarCompra = async () => {
    setProcesando(true);
    try {
      await comprarBoletosAPI(idFuncion, seleccionados);
      setCompraExitosa(true);
      
      setTimeout(() => {
        navigate("/");
      }, 3000);
      
    } catch (error) {
      alert("Hubo un error al procesar tu compra: " + error.message);
      setProcesando(false);
    }
  };

  if (cargando) return <h3 className="font-display" style={{ textAlign: "center", marginTop: "50px", fontSize: "2rem" }}>Cargando sala... 🍿</h3>;

  // --- PANTALLA DE ÉXITO ---
  if (compraExitosa) {
    return (
      <div style={{ height: "calc(100vh - 100px)", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center" }}>
        <CheckCircle2 size={80} color="var(--gold)" style={{ marginBottom: "20px" }} />
        <h1 className="font-display" style={{ fontSize: "4rem", color: "white", margin: 0 }}>¡Reserva Confirmada!</h1>
        <p style={{ color: "var(--muted-foreground)", fontSize: "1.2rem", marginTop: "10px" }}>Tus asientos han sido reservados con éxito.</p>
        <p style={{ color: "var(--primary)", fontSize: "0.9rem", marginTop: "30px", fontWeight: "bold" }}>Redirigiendo a la cartelera...</p>
      </div>
    );
  }

  // --- PANTALLA DE RESERVA NORMAL ---
  return (
    <div style={{ padding: "40px 20px", maxWidth: "900px", margin: "0 auto", minHeight: "80vh" }}>
      <button onClick={() => navigate(-1)} style={{ background: "none", border: "none", color: "var(--primary)", cursor: "pointer", display: "flex", alignItems: "center", gap: "5px", marginBottom: "20px", fontWeight: "bold" }}>
        <ChevronLeft size={20} /> Volver a cartelera
      </button>

      <h1 className="font-display" style={{ fontSize: "2.5rem", textAlign: "center", marginBottom: "10px" }}>Selecciona tus asientos</h1>
      <p style={{ textAlign: "center", color: "var(--muted-foreground)", marginBottom: "40px" }}>Haz clic en los asientos disponibles para agregarlos a tu reserva.</p>
      
      {/* Pantalla simbólica */}
      <div style={{ width: "80%", height: "8px", background: "var(--gradient-red)", margin: "0 auto 10px auto", borderRadius: "10px", boxShadow: "0 10px 20px rgba(229, 9, 20, 0.4)" }}></div>
      <p style={{ textAlign: "center", fontSize: "0.75rem", color: "var(--muted-foreground)", marginBottom: "40px", textTransform: "uppercase", letterSpacing: "3px", fontWeight: "bold" }}>Pantalla</p>

      {/* Leyenda de colores */}
      <div style={{ display: "flex", justifyContent: "center", gap: "20px", marginBottom: "30px", fontSize: "0.85rem", color: "var(--muted-foreground)" }}>
        <span style={{ display: "flex", alignItems: "center", gap: "8px" }}><div style={{ width: "16px", height: "16px", background: "var(--secondary)", borderRadius: "4px" }}></div> Disponible</span>
        <span style={{ display: "flex", alignItems: "center", gap: "8px" }}><div style={{ width: "16px", height: "16px", background: "var(--gold)", borderRadius: "4px" }}></div> Seleccionado</span>
        <span style={{ display: "flex", alignItems: "center", gap: "8px" }}><div style={{ width: "16px", height: "16px", background: "#333", borderRadius: "4px" }}></div> Ocupado</span>
      </div>

      {/* Grid de Asientos */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(40px, 1fr))", gap: "12px", justifyContent: "center", padding: "30px", background: "var(--card)", borderRadius: "1rem", boxShadow: "var(--shadow-card)", maxWidth: "600px", margin: "0 auto" }}>
        {asientos.length === 0 ? (
          <div style={{ gridColumn: "1 / -1", textAlign: "center", color: "var(--muted-foreground)", display: "flex", flexDirection: "column", alignItems: "center", gap: "10px" }}>
            <Info size={32} opacity={0.5} />
            <p>Esta sala aún no tiene asientos configurados.</p>
          </div>
        ) : (
          asientos.map((asiento) => {
            const estaSeleccionado = seleccionados.includes(asiento.id_asiento);
            const estaOcupado = asiento.ocupado;

            return (
              <button
                key={asiento.id_asiento}
                disabled={estaOcupado}
                onClick={() => toggleAsiento(asiento.id_asiento)}
                style={{
                  aspectRatio: "1/1",
                  border: estaSeleccionado ? "2px solid var(--gold)" : "1px solid rgba(255,255,255,0.05)",
                  borderRadius: "8px",
                  cursor: estaOcupado ? "not-allowed" : "pointer",
                  background: estaOcupado ? "#2a2a35" : estaSeleccionado ? "rgba(255, 215, 0, 0.2)" : "var(--secondary)",
                  color: estaSeleccionado ? "var(--gold)" : estaOcupado ? "#1a1a24" : "var(--foreground)",
                  display: "flex", alignItems: "center", justifyContent: "center",
                  transition: "all 0.2s cubic-bezier(0.4, 0, 0.2, 1)",
                  transform: estaSeleccionado ? "scale(1.1)" : "scale(1)"
                }}
                title={`Fila ${asiento.fila} - Asiento ${asiento.numero}`}
              >
                <Armchair size={18} opacity={estaOcupado ? 0.3 : 1} />
              </button>
            );
          })
        )}
      </div>

      {/* Resumen de compra */}
      <div style={{ marginTop: "40px", padding: "25px", background: "var(--card)", borderRadius: "1rem", display: "flex", justifyContent: "space-between", alignItems: "center", boxShadow: "var(--shadow-card)", border: "1px solid rgba(255,255,255,0.05)" }}>
        <div>
          <p style={{ margin: 0, color: "var(--muted-foreground)", fontSize: "0.9rem" }}>Asientos seleccionados: <strong>{seleccionados.length}</strong></p>
          <h3 style={{ margin: "5px 0 0 0", color: "white", fontSize: "1.8rem" }}>Total: <span style={{ color: "var(--gold)" }}>${(seleccionados.length * precioPorBoleto).toLocaleString()}</span></h3>
        </div>
        
        <button 
          onClick={manejarCompra}
          className="cineworld-btn" 
          disabled={seleccionados.length === 0 || procesando}
          style={{ opacity: (seleccionados.length === 0 || procesando) ? 0.5 : 1, cursor: (seleccionados.length === 0 || procesando) ? "not-allowed" : "pointer" }}
        >
          {procesando ? "Procesando..." : "Confirmar Reserva"}
        </button>
      </div>
    </div>
  );
};

export default Reserva;