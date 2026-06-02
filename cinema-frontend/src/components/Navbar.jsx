import { Link, useNavigate } from 'react-router-dom';
import { Film, LogOut, LayoutDashboard } from 'lucide-react';

const Navbar = () => {
  const navigate = useNavigate();
  const token = localStorage.getItem('token');

  const cerrarSesion = () => {
    localStorage.removeItem('token');
    navigate('/login');
  };

  return (
    <nav className="cineworld-nav">
      <div>
        <Link to="/" style={{ textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '8px' }}>
          <Film color="var(--primary)" size={28} />
          <span className="font-display" style={{ color: 'var(--foreground)', fontSize: '2rem' }}>
            CineWorld
          </span>
        </Link>
      </div>

      <div style={{ display: 'flex', gap: '20px', alignItems: 'center' }}>
        <Link to="/" style={{ color: 'var(--foreground)', textDecoration: 'none', fontWeight: '500' }}>Cartelera</Link>
        
        {token ? (
          <>
            <Link to="/admin" style={{ color: 'var(--foreground)', textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '5px' }}>
              <LayoutDashboard size={18} /> Panel Admin
            </Link>
            <button onClick={cerrarSesion} className="cineworld-btn cineworld-btn-secondary">
              <LogOut size={16} /> Cerrar Sesión
            </button>
          </>
        ) : (
          <Link to="/login" className="cineworld-btn" style={{ textDecoration: 'none' }}>
            Iniciar Sesión
          </Link>
        )}
      </div>
    </nav>
  );
};

export default Navbar;