import { BrowserRouter, Routes, Route } from 'react-router-dom';

// Importamos nuestras páginas y componentes
import Navbar from './components/Navbar';
import Login from './pages/auth/Login';
import Cartelera from './pages/client/Cartelera';
import PeliculasCRUD from './pages/admin/PeliculasCRUD';
import Reserva from './pages/client/Reserva'; // <-- ¡Esta es la línea que faltaba!

function App() {
  return (
    <BrowserRouter>
      {/* El Navbar siempre visible */}
      <Navbar /> 
      
      <Routes>
        <Route path="/" element={<Cartelera />} />
        <Route path="/login" element={<Login />} />
        <Route path="/admin" element={<PeliculasCRUD />} />
        
        {/* Ruta para el selector de asientos dinámica */}
        <Route path="/reserva/:idFuncion" element={<Reserva />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
