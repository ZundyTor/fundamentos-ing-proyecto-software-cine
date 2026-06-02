import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { loginUsuario } from '../../services/api';
import { LogIn, Film } from 'lucide-react';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const manejarEnvio = async (e) => {
    e.preventDefault();
    try {
      const data = await loginUsuario(email, password);
      localStorage.setItem('token', data.token);
      navigate('/admin');
    } catch (err) {
      setError(err.message);
    }
  };

  // Estilo reutilizable para los inputs oscuros
  const inputStyle = {
    width: '100%',
    padding: '12px 15px',
    borderRadius: '0.5rem',
    border: '1px solid var(--secondary)',
    backgroundColor: 'rgba(255,255,255,0.05)',
    color: 'var(--foreground)',
    outline: 'none',
    fontSize: '1rem',
    marginBottom: '15px'
  };

  return (
    <div style={{ 
      minHeight: 'calc(100vh - 75px)', // Restamos la altura del Navbar
      display: 'flex', 
      alignItems: 'center', 
      justifyContent: 'center',
      padding: '20px'
    }}>
      <div style={{ 
        backgroundColor: 'var(--card)', 
        padding: '40px', 
        borderRadius: '1.5rem', 
        boxShadow: 'var(--shadow-card)',
        width: '100%',
        maxWidth: '400px',
        textAlign: 'center'
      }}>
        <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '20px' }}>
          <div style={{ background: 'var(--gradient-red)', padding: '15px', borderRadius: '50%', boxShadow: 'var(--shadow-glow)' }}>
            <Film color="white" size={32} />
          </div>
        </div>
        
        <h2 className="font-display" style={{ fontSize: '2.5rem', marginBottom: '5px' }}>Bienvenido de nuevo</h2>
        <p style={{ color: 'var(--muted-foreground)', marginBottom: '30px', fontSize: '0.9rem' }}>Ingresa tus credenciales para acceder al panel</p>

        {error && (
          <div style={{ backgroundColor: 'rgba(220, 53, 69, 0.1)', color: '#ff4d4d', padding: '10px', borderRadius: '8px', marginBottom: '20px', border: '1px solid rgba(220, 53, 69, 0.3)' }}>
            {error}
          </div>
        )}

        <form onSubmit={manejarEnvio} style={{ textAlign: 'left' }}>
          <label style={{ display: 'block', marginBottom: '5px', color: 'var(--muted-foreground)', fontSize: '0.85rem', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Correo Electrónico</label>
          <input 
            type="email" 
            value={email} 
            onChange={(e) => setEmail(e.target.value)} 
            required 
            style={inputStyle}
            placeholder="admin@cinema.com"
          />

          <label style={{ display: 'block', marginBottom: '5px', color: 'var(--muted-foreground)', fontSize: '0.85rem', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Contraseña</label>
          <input 
            type="password" 
            value={password} 
            onChange={(e) => setPassword(e.target.value)} 
            required 
            style={inputStyle}
            placeholder="••••••••"
          />

          <button type="submit" className="cineworld-btn" style={{ width: '100%', justifyContent: 'center', marginTop: '10px', padding: '12px' }}>
            <LogIn size={18} /> Iniciar Sesión
          </button>
        </form>
      </div>
    </div>
  );
};

export default Login;