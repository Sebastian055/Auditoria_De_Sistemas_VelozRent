import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useAuth } from '../../App';


function Reservations() {
  const { token, user } = useAuth();
  const [reservas, setReservas] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchReservas();
  }, []);

  const fetchReservas = async () => {
    try {
      setLoading(true);
      const res = await axios.get('/api/reservations', {
        headers: { Authorization: `Bearer ${token}` }
      });
      setReservas(res.data.reservas || []);
    } catch (err) {
      setError('Error al cargar las reservas');
    } finally {
      setLoading(false);
    }
  };

  const cancelReservation = async (id) => {
    try {
      await axios.delete(`/api/reservations/${id}`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      fetchReservas();
    } catch (err) {
      setError('Error al cancelar la reserva');
    }
  };

  const getEstadoBadge = (estado) => {
    const map = {
      pendiente: { bg: '#FEF3C7', color: '#92400E', label: 'Pendiente' },
      confirmada: { bg: '#DCFCE7', color: '#166534', label: 'Confirmada' },
      en_curso: { bg: '#DBEAFE', color: '#1E40AF', label: 'En curso' },
      completada: { bg: '#F3F4F6', color: '#374151', label: 'Completada' },
      cancelada: { bg: '#FEE2E2', color: '#991B1B', label: 'Cancelada' },
    };
    const s = map[estado] || { bg: '#F3F4F6', color: '#374151', label: estado };
    return (
      <span style={{
        padding: '0.3rem 0.8rem', borderRadius: '100px',
        fontSize: '0.75rem', fontWeight: 700, background: s.bg, color: s.color,
        textTransform: 'uppercase', letterSpacing: '0.04em'
      }}>
        {s.label}
      </span>
    );
  };

  if (loading) {
    return (
      <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '50vh' }}>
        <div className="spinner" />
      </div>
    );
  }

  return (
    <div className="reservations-page">
      <div style={{ marginBottom: '2.5rem' }}>
        <h1 style={{ fontFamily: 'Outfit, sans-serif', fontSize: '2rem', fontWeight: 700, color: '#1A1A2E', marginBottom: '0.5rem' }}>
          Mis Reservas
        </h1>
        <p style={{ color: '#6B7280' }}>
          Hola, {user?.nombre}. Aquí puedes ver y gestionar todas tus reservas.
        </p>
      </div>

      {error && (
        <div className="error-message" style={{ marginBottom: '1.5rem', opacity: 1 }}>
          ⚠️ {error}
        </div>
      )}

      {reservas.length === 0 ? (
        <div style={{ textAlign: 'center', padding: '5rem 2rem', background: 'white', borderRadius: '16px', border: '1px solid #E5E7EB' }}>
          <div style={{ fontSize: '4rem', marginBottom: '1rem' }}>🚗</div>
          <h3 style={{ color: '#1A1A2E', marginBottom: '0.5rem' }}>No tienes reservas todavía</h3>
          <p style={{ color: '#6B7280', marginBottom: '1.5rem' }}>¡Reserva tu primer vehículo y comienza a explorar Colombia!</p>
          <a href="/vehiculos" className="btn-primary">Ver vehículos disponibles</a>
        </div>
      ) : (
        <div>
          {reservas.map((r) => (
            <div key={r.id} className="reservation-card">
              {/* Imagen del vehículo */}
              <div style={{
                width: '100px', height: '80px', borderRadius: '10px', overflow: 'hidden',
                background: '#E8F5EE', flexShrink: 0
              }}>
                {r.vehiculo?.imagen_url ? (
                  <img
                    src={r.vehiculo.imagen_url}
                    alt={`${r.vehiculo?.marca} ${r.vehiculo?.modelo}`}
                    style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                  />
                ) : (
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height: '100%', fontSize: '2rem' }}>🚗</div>
                )}
              </div>

              {/* Info */}
              <div style={{ flex: 1 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '0.5rem' }}>
                  <h3 style={{ fontFamily: 'Outfit, sans-serif', fontSize: '1.1rem', fontWeight: 700, color: '#1A1A2E' }}>
                    {r.vehiculo?.marca || 'Vehículo'} {r.vehiculo?.modelo || ''} {r.vehiculo?.anio || ''}
                  </h3>
                  {getEstadoBadge(r.estado_reserva)}
                </div>

                <div style={{ display: 'flex', gap: '2rem', flexWrap: 'wrap' }}>
                  <div>
                    <span style={{ fontSize: '0.75rem', color: '#9CA3AF', fontWeight: 600, textTransform: 'uppercase', display: 'block' }}>
                      Recogida
                    </span>
                    <span style={{ fontSize: '0.9rem', color: '#374151', fontWeight: 500 }}>
                      📅 {r.fecha_inicio ? new Date(r.fecha_inicio).toLocaleDateString('es-CO') : 'N/A'}
                    </span>
                  </div>
                  <div>
                    <span style={{ fontSize: '0.75rem', color: '#9CA3AF', fontWeight: 600, textTransform: 'uppercase', display: 'block' }}>
                      Devolución
                    </span>
                    <span style={{ fontSize: '0.9rem', color: '#374151', fontWeight: 500 }}>
                      📅 {r.fecha_fin ? new Date(r.fecha_fin).toLocaleDateString('es-CO') : 'N/A'}
                    </span>
                  </div>
                  <div>
                    <span style={{ fontSize: '0.75rem', color: '#9CA3AF', fontWeight: 600, textTransform: 'uppercase', display: 'block' }}>
                      Total
                    </span>
                    <span style={{ fontSize: '0.9rem', color: '#00A650', fontWeight: 700 }}>
                      {/* */}
                      ${r.precio_total} COP
                    </span>
                  </div>
                  {r.agencia && (
                    <div>
                      <span style={{ fontSize: '0.75rem', color: '#9CA3AF', fontWeight: 600, textTransform: 'uppercase', display: 'block' }}>
                        Agencia
                      </span>
                      <span style={{ fontSize: '0.9rem', color: '#374151', fontWeight: 500 }}>
                        🏢 {r.agencia.nombre || 'N/A'}
                      </span>
                    </div>
                  )}
                </div>
              </div>

              {/* Acciones */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', alignItems: 'flex-end' }}>
                <span style={{ fontSize: '0.8rem', color: '#9CA3AF' }}>#{r.id}</span>
                {(r.estado_reserva === 'pendiente' || r.estado_reserva === 'confirmada') && (
                  <button
                    className="btn-danger"
                    onClick={() => cancelReservation(r.id)}
                  >
                    Cancelar reserva
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default Reservations;
