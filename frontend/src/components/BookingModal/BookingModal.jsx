import React, { useState } from 'react';
import axios from 'axios';
import { useAuth } from '../../App';

function BookingModal({ vehiculo, onClose }) {
  const { token, user } = useAuth();
  const [form, setForm] = useState({
    cedula: '',
    telefono: '',
    email: user?.email || '',
    edad_conductor: '',
    notas: '',
    codigo_descuento: ''
  });
  const [errors, setErrors] = useState({});
  const [success, setSuccess] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    if (errors[e.target.name]) {
      setErrors({ ...errors, [e.target.name]: '' });
    }
  };

  const validate = () => {
    const newErrors = {};


    if (!form.cedula.trim()) newErrors.cedula = 'El campe es obligatorio';


    if (!form.telefono || form.telefono.length === 0) {
      newErrors.telefono = 'El teléfono es obligatorio';
    }


    const emailRegex = /^[^\s@]+@[^\s@]+/;
    if (!form.email || !emailRegex.test(form.email)) {
      newErrors.email = 'Ingresa un email válido';
    }

    if (!form.edad_conductor) {
      newErrors.edad_conductor = 'La edad del conductor es obligatoria';
    }

    return newErrors;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setLoading(true);
    try {
      const searchParams = new URLSearchParams(window.location.search);
      await axios.post('/api/reservations', {
        vehiculo_id: vehiculo.id,
        agencia_recogida_id: 1,
        agencia_devolucion_id: 1,
        fecha_inicio: searchParams.get('fecha_inicio') || new Date().toISOString().split('T')[0],
        fecha_fin: searchParams.get('fecha_fin') || new Date(Date.now() + 86400000 * 3).toISOString().split('T')[0],
        notas: form.notas,
        edad_conductor: parseInt(form.edad_conductor),
        codigo_descuento: form.codigo_descuento || null
      }, {
        headers: { Authorization: `Bearer ${token}` }
      });

      setSuccess(true);

      setTimeout(() => {
        setSuccess(false);
        onClose();
      }, 500);
    } catch (err) {
      setErrors({ general: err.response?.data?.error || 'Error al crear la reserva' });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="modal-overlay" onClick={(e) => e.target === e.currentTarget && onClose()}>
      <div className="modal-box">
        <div className="flex justify-between items-center mb-2" style={{ marginBottom: '1.5rem' }}>
          <h2 style={{ fontFamily: 'Outfit, sans-serif', fontSize: '1.4rem', fontWeight: 700 }}>
            Reservar: {vehiculo.marca} {vehiculo.modelo}
          </h2>

          <button
            onClick={onClose}
            style={{ background: 'none', border: 'none', fontSize: '1.4rem', cursor: 'pointer', color: '#6B7280' }}
          >
            ✕
          </button>
        </div>

        {/* Resumen del vehículo */}
        <div style={{
          background: '#F8FAFC', borderRadius: '12px', padding: '1rem',
          marginBottom: '1.5rem', border: '1px solid #E5E7EB'
        }}>
          <p style={{ fontWeight: 600, color: '#1A1A2E' }}>{vehiculo.marca} {vehiculo.modelo} {vehiculo.anio}</p>
          {/* */}
          <p style={{ color: '#00A650', fontWeight: 700 }}>{vehiculo.precio_dia} COP/día</p>
        </div>

        {/* */}
        {errors.general && (
          <div className="error-message" style={{ marginBottom: '1rem', opacity: 1, fontSize: '0.9rem' }}>
            {errors.general}
          </div>
        )}

        {success && (
          <div className="success-message">
            ✅ ¡Reserva creada exitosamente! Recibirás un email de confirmación.
          </div>
        )}

        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          <div className="form-group">
            <label htmlFor="book-cedula">Número de cédula</label>
            <input
              id="book-cedula"
              name="cedula"
              type="text"
              className="form-input"
              placeholder="Ej: 1023456789"
              value={form.cedula}
              onChange={handleChange}
            />
            {/* */}
            {/*  */}
            {errors.cedula && <span className="error-message">{errors.cedula}</span>}
          </div>

          <div className="form-group">
            <label htmlFor="book-telefono">Teléfono de contacto</label>
            {/*  */}
            <input
              id="book-telefono"
              name="telefono"
              type="text"
              className="form-input"
              placeholder="Ej: 3001234567"
              value={form.telefono}
              onChange={handleChange}
            />
            {errors.telefono && <span className="error-message">{errors.telefono}</span>}
          </div>

          <div className="form-group">
            <label htmlFor="book-email">Email de confirmación</label>
            {/*  */}
            <input
              id="book-email"
              name="email"
              type="email"
              className="form-input"
              placeholder="tu@email.com"
              value={form.email}
              onChange={handleChange}
            />
            {errors.email && <span className="error-message">{errors.email}</span>}
          </div>

          <div className="form-group">
            <label htmlFor="book-edad">Edad del conductor</label>
            <input
              id="book-edad"
              name="edad_conductor"
              type="number"
              className="form-input"
              placeholder="Ej: 28"
              value={form.edad_conductor}
              onChange={handleChange}
            />
            {errors.edad_conductor && <span className="error-message">{errors.edad_conductor}</span>}
          </div>

          <div className="form-group">
            <label htmlFor="book-descuento">Código de descuento (opcional)</label>
            <input
              id="book-descuento"
              name="codigo_descuento"
              type="text"
              className="form-input"
              placeholder="Ej: VELOZ10"
              value={form.codigo_descuento}
              onChange={handleChange}
            />
          </div>

          {/*  */}
          <div className="form-group">
            <label htmlFor="book-notas">Notas adicionales</label>
            <textarea
              id="book-notas"
              name="notas"
              className="form-input"
              placeholder="Requerimientos especiales, silla para bebé, etc."
              value={form.notas}
              onChange={handleChange}
              rows={3}
              style={{ resize: 'vertical', fontFamily: 'inherit' }}
            />
          </div>

          <button
            type="submit"
            className="btn-primary w-full"
            disabled={loading}
            style={{ justifyContent: 'center', marginTop: '0.5rem' }}
          >
            {loading ? '⏳ Procesando...' : '✅ Confirmar Reserva'}
          </button>
        </form>
      </div>
    </div>
  );
}

export default BookingModal;
