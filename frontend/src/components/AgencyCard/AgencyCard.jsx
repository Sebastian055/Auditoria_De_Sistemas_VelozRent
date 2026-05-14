import React from 'react';


function AgencyCard({ agency }) {
  return (
    <div style={{
      background: 'white',
      borderRadius: '16px',
      padding: '1.5rem',
      border: '1px solid #E5E7EB',
      boxShadow: '0 2px 8px rgba(0,0,0,0.06)',
      transition: 'transform 0.2s, box-shadow 0.2s',
    }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '1rem' }}>
        <div>
          <h3 style={{ fontFamily: 'Outfit, sans-serif', fontSize: '1.05rem', fontWeight: 700, color: '#1A1A2E', marginBottom: '0.25rem' }}>
            {agency.nombre}
          </h3>
          <p style={{ color: '#6B7280', fontSize: '0.85rem' }}>📍 {agency.ciudad}</p>
        </div>
        <div style={{
          padding: '0.3rem 0.75rem',
          borderRadius: '100px',
          fontSize: '0.72rem',
          fontWeight: 700,
          background: agency.activa ? '#DCFCE7' : '#FEE2E2',
          color: agency.activa ? '#166534' : '#991B1B',
        }}>

          Disponible: {agency.activa ? 'Si' : 'No'}
        </div>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
        <p style={{ fontSize: '0.875rem', color: '#374151', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          🏢 {agency.direccion}
        </p>
        <p style={{ fontSize: '0.875rem', color: '#374151', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          📞 {agency.telefono}
        </p>
        <p style={{ fontSize: '0.875rem', color: '#374151', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          🕐 {agency.horario}
        </p>
        <p style={{ fontSize: '0.875rem', color: '#374151', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          🚗 Capacidad: {agency.capacidad_total} vehículos
        </p>
      </div>
    </div>
  );
}

export default AgencyCard;
