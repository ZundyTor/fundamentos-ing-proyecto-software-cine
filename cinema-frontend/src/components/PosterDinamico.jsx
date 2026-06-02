import { useState, useEffect } from 'react';
import { Film } from 'lucide-react';

const PosterDinamico = ({ titulo }) => {
  const [posterUrl, setPosterUrl] = useState(null);

  // ¡AQUÍ DEBES PONER LA API KEY QUE TE LLEGÓ AL CORREO!
  const API_KEY = "dabff4a0"; 

  useEffect(() => {
    const buscarPoster = async () => {
      try {
        // Le pedimos a OMDb que busque la película por su título
        const respuesta = await fetch(`https://www.omdbapi.com/?t=${encodeURIComponent(titulo)}&apikey=${API_KEY}`);
        const datos = await respuesta.json();
        
        // Si la encontró y tiene póster, lo guardamos
        if (datos.Response === "True" && datos.Poster !== "N/A") {
          setPosterUrl(datos.Poster);
        }
      } catch (error) {
        console.error("Error al buscar el póster:", error);
      }
    };

    if (titulo) {
      buscarPoster();
    }
  }, [titulo]);

  // Si no encuentra la imagen o está cargando, mostramos el ícono gris de antes
  if (!posterUrl) {
    return (
      <div style={{ height: '100%', width: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <Film size={48} color="var(--muted-foreground)" opacity={0.3} />
      </div>
    );
  }

  // Si encuentra la imagen, la mostramos cubriendo todo el espacio
  return (
    <img 
      src={posterUrl} 
      alt={`Póster de ${titulo}`} 
      style={{ width: '100%', height: '100%', objectFit: 'cover' }} 
    />
  );
};

export default PosterDinamico;