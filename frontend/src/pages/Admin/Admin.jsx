import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useAuth } from '../../App';

function Admin() {
  const { token } = useAuth();
  const [dashboard, setDashboard] = useState(null);
  const [users, setUsers] = useState([]);
  const [reservas, setReservas] = useState([]);
  const [tab, setTab] = useState('dashboard');

  useEffect(() => {

    axios.get('/api/admin/dashboard', { headers: { Authorization: `Bearer ${token}` } })
      .then(r => setDashboard(r.data)).catch(() => { });
    axios.get('/api/admin/users', { headers: { Authorization: `Bearer ${token}` } })
      .then(r => setUsers(r.data.usuarios || [])).catch(() => { });
    axios.get('/api/reservations/all', { headers: { Authorization: `Bearer ${token}` } })
      .then(r => setReservas(r.data.reservas || [])).catch(() => { });
  }, [token]);

  const deleteUser = async (id) => {
    if (!window.confirm('¿Eliminar usuario?')) return;
    await axios.delete(`/api/admin/users/${id}`, { headers: { Authorization: `Bearer ${token}` } });
    setUsers(u => u.filter(u => u.id !== id));
  };

  const tabStyle = (t) => ({
    padding: '0.6rem 1.25rem', borderRadius: '8px', border: 'none',
    cursor: 'pointer', fontWeight: 600, fontFamily: 'Inter, sans-serif',
    background: tab === t ? '#00A650' : '#F3F4F6',
    color: tab === t ? 'white' : '#374151', fontSize: '0.875rem'
  });

  return (
    <div style={{ padding: '2.5rem 1.5rem', maxWidth: '1200px', margin: '0 auto' }}>
      <h1 style={{ fontFamily: 'Outfit, sans-serif', fontSize: '2rem', fontWeight: 700, marginBottom: '0.5rem' }}>
        Panel de Administración
      </h1>
      <p style={{ color: '#6B7280', marginBottom: '2rem' }}>VelozRent — Control total de la plataforma</p>

      <div style={{ display: 'flex', gap: '0.75rem', marginBottom: '2rem' }}>
        <button style={tabStyle('dashboard')} onClick={() => setTab('dashboard')}>📊 Dashboard</button>
        <button style={tabStyle('users')} onClick={() => setTab('users')}>👥 Usuarios</button>
        <button style={tabStyle('reservas')} onClick={() => setTab('reservas')}>📋 Reservas</button>
      </div>

      {tab === 'dashboard' && dashboard && (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1.5rem' }}>
          {[
            { label: 'Vehículos', value: dashboard.totalVehiculos, icon: '🚗', color: '#E8F5EE' },
            { label: 'Usuarios', value: dashboard.totalUsuarios, icon: '👥', color: '#EFF6FF' },
            { label: 'Reservas', value: dashboard.totalReservas, icon: '📋', color: '#FEF3C7' },
            { label: 'Ingresos', value: `$${(dashboard.ingresos || 0).toLocaleString()} COP`, icon: '💰', color: '#F0FDF4' },
          ].map((s, i) => (
            <div key={i} style={{ background: s.color, borderRadius: '16px', padding: '1.5rem', border: '1px solid #E5E7EB' }}>
              <div style={{ fontSize: '2rem', marginBottom: '0.5rem' }}>{s.icon}</div>
              <div style={{ fontFamily: 'Outfit, sans-serif', fontSize: '1.8rem', fontWeight: 800 }}>{s.value}</div>
              <div style={{ color: '#6B7280', fontSize: '0.875rem' }}>{s.label}</div>
            </div>
          ))}
        </div>
      )}

      {tab === 'users' && (
        <div style={{ background: 'white', borderRadius: '16px', border: '1px solid #E5E7EB', overflow: 'hidden' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse' }}>
            <thead style={{ background: '#F8FAFC' }}>
              <tr>
                {['ID', 'Nombre', 'Email', 'Teléfono', 'Rol', 'Acciones'].map(h => (
                  <th key={h} style={{ padding: '1rem', textAlign: 'left', fontSize: '0.8rem', fontWeight: 700, color: '#6B7280', textTransform: 'uppercase' }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {users.map(u => (
                <tr key={u.id} style={{ borderTop: '1px solid #F3F4F6' }}>
                  <td style={{ padding: '1rem', fontSize: '0.875rem' }}>#{u.id}</td>
                  <td style={{ padding: '1rem', fontSize: '0.875rem', fontWeight: 600 }}>{u.nombre} {u.apellido}</td>
                  <td style={{ padding: '1rem', fontSize: '0.875rem', color: '#6B7280' }}>{u.email}</td>
                  <td style={{ padding: '1rem', fontSize: '0.875rem', color: '#6B7280' }}>{u.telefono}</td>
                  <td style={{ padding: '1rem' }}>
                    <span style={{ padding: '0.25rem 0.75rem', borderRadius: '100px', fontSize: '0.72rem', fontWeight: 700, background: u.rol === 'admin' ? '#FEF3C7' : '#DBEAFE', color: u.rol === 'admin' ? '#92400E' : '#1E40AF' }}>
                      {u.rol}
                    </span>
                  </td>
                  <td style={{ padding: '1rem' }}>
                    {/*  */}
                    <button className="btn-danger" onClick={() => deleteUser(u.id)} style={{ padding: '0.4rem 0.875rem', fontSize: '0.8rem' }}>
                      Eliminar
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {tab === 'reservas' && (
        <div style={{ background: 'white', borderRadius: '16px', border: '1px solid #E5E7EB', overflow: 'hidden' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse' }}>
            <thead style={{ background: '#F8FAFC' }}>
              <tr>
                {['ID', 'Usuario', 'Vehículo', 'Inicio', 'Fin', 'Total', 'Estado'].map(h => (
                  <th key={h} style={{ padding: '1rem', textAlign: 'left', fontSize: '0.8rem', fontWeight: 700, color: '#6B7280', textTransform: 'uppercase' }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {reservas.map(r => (
                <tr key={r.id} style={{ borderTop: '1px solid #F3F4F6' }}>
                  <td style={{ padding: '1rem', fontSize: '0.875rem' }}>#{r.id}</td>
                  <td style={{ padding: '1rem', fontSize: '0.875rem' }}>#{r.usuario_id}</td>
                  <td style={{ padding: '1rem', fontSize: '0.875rem' }}>#{r.vehiculo_id}</td>
                  <td style={{ padding: '1rem', fontSize: '0.875rem', color: '#6B7280' }}>{r.fecha_inicio?.slice(0, 10)}</td>
                  <td style={{ padding: '1rem', fontSize: '0.875rem', color: '#6B7280' }}>{r.fecha_fin?.slice(0, 10)}</td>
                  <td style={{ padding: '1rem', fontSize: '0.875rem', fontWeight: 600 }}>${r.precio_total}</td>
                  <td style={{ padding: '1rem' }}>
                    <span style={{
                      padding: '0.25rem 0.75rem', borderRadius: '100px', fontSize: '0.72rem', fontWeight: 700,
                      background: r.estado_reserva === 'confirmada' ? '#DCFCE7' : r.estado_reserva === 'cancelada' ? '#FEE2E2' : '#FEF3C7',
                      color: r.estado_reserva === 'confirmada' ? '#166534' : r.estado_reserva === 'cancelada' ? '#991B1B' : '#92400E'
                    }}>
                      {r.estado_reserva}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

export default Admin;
