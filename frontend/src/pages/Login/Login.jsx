import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { useAuth } from '../../App';

function Login() {
  const navigate = useNavigate();
  const { login } = useAuth();
  const [email, setEmail] = useState('');
  const [contrasena, setContrasena] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    if (!email || !contrasena) { setError('Completa todos los campos'); return; }
    setLoading(true);
    try {
      const res = await axios.post('/api/auth/login', { email, contrasena });
      login(res.data.user, res.data.token);
      navigate('/');
    } catch (err) {
      setError(err.response?.data?.error || 'Credenciales inválidas');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-page">
      <div className="auth-card">
        <div className="auth-logo">
          <div style={{width:'48px',height:'48px',background:'linear-gradient(135deg,#00A650,#007A3C)',borderRadius:'12px',display:'flex',alignItems:'center',justifyContent:'center',fontSize:'1.5rem',margin:'0 auto 0.75rem'}}>🚗</div>
          <span style={{fontFamily:'Outfit,sans-serif',fontSize:'1.5rem',fontWeight:800}}>Veloz<span style={{color:'#00A650'}}>Rent</span></span>
        </div>
        <h1 className="auth-title">Bienvenido de vuelta</h1>
        <p className="auth-subtitle">Inicia sesión en tu cuenta VelozRent</p>

        {error && (
          <div className="error-message" style={{marginBottom:'1rem',opacity:1,fontSize:'0.9rem'}}>
            ⚠️ {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="auth-form">
          <div className="form-group">
            <label htmlFor="login-email">Correo electrónico</label>
            <input
              id="login-email" type="email" className="form-input"
              placeholder="tu@email.com" value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>
          <div className="form-group">
            <label htmlFor="login-password">Contraseña</label>
            <input
              id="login-password" type="password" className="form-input"
              placeholder="Tu contraseña" value={contrasena}
              onChange={(e) => setContrasena(e.target.value)}
            />
          </div>
          <button type="submit" className="btn-primary w-full" disabled={loading} style={{justifyContent:'center',padding:'0.875rem'}}>
            {loading ? '⏳ Ingresando...' : '🔑 Iniciar sesión'}
          </button>
        </form>

        <div style={{marginTop:'1.5rem',padding:'1rem',background:'#F8FAFC',borderRadius:'10px',border:'1px solid #E5E7EB'}}>
          <p style={{fontSize:'0.8rem',color:'#6B7280',marginBottom:'0.5rem',fontWeight:600}}>Credenciales de prueba:</p>
          <p style={{fontSize:'0.8rem',color:'#374151'}}>👨‍💼 Admin: admin@velozrent.com / Admin123!</p>
          <p style={{fontSize:'0.8rem',color:'#374151'}}>👤 Cliente: ana.martinez@gmail.com / password123</p>
        </div>

        <p style={{textAlign:'center',marginTop:'1.5rem',color:'#6B7280',fontSize:'0.9rem'}}>
          ¿No tienes cuenta?{' '}<Link to="/registro" style={{color:'#00A650',fontWeight:600,textDecoration:'none'}}>Regístrate gratis</Link>
        </p>
      </div>
    </div>
  );
}

export default Login;
