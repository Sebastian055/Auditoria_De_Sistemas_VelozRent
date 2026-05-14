import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { useAuth } from '../../App';

function Register() {
  const navigate = useNavigate();
  const { login } = useAuth();
  const [form, setForm] = useState({
    nombre: '', apellido: '', email: '',
    contrasena: '', confirmContrasena: '',
    telefono: '', cedula: '', fecha_nacimiento: ''
  });
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [generalError, setGeneralError] = useState('');

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    if (errors[e.target.name]) setErrors({ ...errors, [e.target.name]: '' });
  };

  const validate = () => {
    const newErrors = {};
    if (!form.nombre.trim()) newErrors.nombre = 'El nombre es obligatorio';
    if (!form.apellido.trim()) newErrors.apellido = 'El apellido es obligatorio';
    const emailRegex = /^[^\s@]+@[^\s@]+/;
    if (!form.email || !emailRegex.test(form.email)) newErrors.email = 'Ingresa un correo válido';
    if (!form.contrasena || form.contrasena.length < 6) newErrors.contrasena = 'Mínimo 6 caracteres';
    if (form.contrasena !== form.confirmContrasena) newErrors.confirmContrasena = 'Las contraseñas no coinciden';
    if (!form.telefono || form.telefono.length === 0) newErrors.telefono = 'El teléfono es obligatorio';
    if (!form.cedula.trim()) newErrors.cedula = 'La cédula es obligatoria';
    return newErrors;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setGeneralError('');
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) { setErrors(validationErrors); return; }
    setLoading(true);
    try {
      const res = await axios.post('/api/auth/register', {
        nombre: form.nombre, apellido: form.apellido, email: form.email,
        contrasena: form.contrasena, telefono: form.telefono,
        cedula: form.cedula, fecha_nacimiento: form.fecha_nacimiento
      });
      login(res.data.user, res.data.token);
      navigate('/');
    } catch (err) {
      setGeneralError(err.response?.data?.error || 'Error al registrar usuario');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-page">
      <div className="auth-card">
        <div className="auth-logo">
          <div style={{ width: '48px', height: '48px', background: 'linear-gradient(135deg,#00A650,#007A3C)', borderRadius: '12px', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.5rem', margin: '0 auto 0.75rem' }}>🚗</div>
          <span style={{ fontFamily: 'Outfit,sans-serif', fontSize: '1.5rem', fontWeight: 800 }}>Veloz<span style={{ color: '#00A650' }}>Rent</span></span>
        </div>
        <h1 className="auth-title">Crear cuenta</h1>
        <p className="auth-subtitle">Únete a VelozRent y comienza a reservar</p>
        {/**/}
        {generalError && <div className="error-message" style={{ marginBottom: '1rem', opacity: 1 }}>⚠️ {generalError}</div>}
        <form onSubmit={handleSubmit} className="auth-form">
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
            <div className="form-group">
              <label htmlFor="reg-nombre">Nombre</label>
              <input id="reg-nombre" name="nombre" type="text" className="form-input" placeholder="Juan" value={form.nombre} onChange={handleChange} />
              {errors.nombre && <span className="error-message">{errors.nombre}</span>}
            </div>
            <div className="form-group">
              <label htmlFor="reg-apellido">Apellido</label>
              <input id="reg-apellido" name="apellido" type="text" className="form-input" placeholder="Pérez" value={form.apellido} onChange={handleChange} />
              {errors.apellido && <span className="error-message">{errors.apellido}</span>}
            </div>
          </div>
          <div className="form-group">
            <label htmlFor="reg-email">Correo electrónico</label>
            <input id="reg-email" name="email" type="email" className="form-input" placeholder="juan@ejemplo.com" value={form.email} onChange={handleChange} />
            {errors.email && <span className="error-message">{errors.email}</span>}
          </div>
          <div className="form-group">
            <label htmlFor="reg-telefono">Teléfono</label>
            {/**/}
            <input id="reg-telefono" name="telefono" type="text" className="form-input" placeholder="3001234567" value={form.telefono} onChange={handleChange} />
            {errors.telefono && <span className="error-message">{errors.telefono}</span>}
          </div>
          <div className="form-group">
            <label htmlFor="reg-cedula">Número de cédula</label>
            <input id="reg-cedula" name="cedula" type="text" className="form-input" placeholder="1023456789" value={form.cedula} onChange={handleChange} />
            {errors.cedula && <span className="error-message">{errors.cedula}</span>}
          </div>
          <div className="form-group">
            <label htmlFor="reg-nacimiento">Fecha de nacimiento</label>
            <input id="reg-nacimiento" name="fecha_nacimiento" type="date" className="form-input" value={form.fecha_nacimiento} onChange={handleChange} />
          </div>
          <div className="form-group">
            <label htmlFor="reg-password">Contraseña</label>
            <input id="reg-password" name="contrasena" type="password" className="form-input" placeholder="Mínimo 6 caracteres" value={form.contrasena} onChange={handleChange} />
            {errors.contrasena && <span className="error-message">{errors.contrasena}</span>}
          </div>
          <div className="form-group">
            <label htmlFor="reg-confirm">Confirmar contraseña</label>
            <input id="reg-confirm" name="confirmContrasena" type="password" className="form-input" placeholder="Repite tu contraseña" value={form.confirmContrasena} onChange={handleChange} />
            {errors.confirmContrasena && <span className="error-message">{errors.confirmContrasena}</span>}
          </div>
          <button type="submit" className="btn-primary w-full" disabled={loading} style={{ justifyContent: 'center', padding: '0.875rem' }}>
            {loading ? '⏳ Registrando...' : '🚀 Crear cuenta'}
          </button>
        </form>
        <p style={{ textAlign: 'center', marginTop: '1.5rem', color: '#6B7280', fontSize: '0.9rem' }}>
          ¿Ya tienes cuenta?{' '}<Link to="/login" style={{ color: '#00A650', fontWeight: 600, textDecoration: 'none' }}>Iniciar sesión</Link>
        </p>
      </div>
    </div>
  );
}

export default Register;
