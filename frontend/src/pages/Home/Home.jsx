import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import HeroSearch from '../../components/HeroSearch/HeroSearch';
import AgencyCard from '../../components/AgencyCard/AgencyCard';


function Home() {
  const navigate = useNavigate();
  const [agencias, setAgencias] = useState([]);
  const [stats, setStats] = useState({ vehiculos: 0, agencias: 0, reservas: 0 });

  useEffect(() => {
    axios.get('/api/admin/agencies')
      .then(res => setAgencias(res.data.agencias || []))
      .catch(() => setAgencias([]));
  }, []);

  const features = [
    { icon: '🔒', title: 'Seguro y Confiable', desc: 'Todos nuestros vehículos cuentan con seguro completo y revisión técnica al día.' },
    { icon: '⚡', title: 'Reserva Instantánea', desc: 'Confirma tu reserva en minutos. Sin filas, sin papeleos innecesarios.' },
    { icon: '🗺️', title: '5 Ciudades', desc: 'Presencia en las principales ciudades de Colombia con entrega y recepción flexible.' },
    { icon: '💎', title: 'Flota Premium', desc: 'Desde vehículos económicos hasta autos de lujo. Para cada presupuesto y necesidad.' },
    { icon: '📱', title: 'App Móvil', desc: 'Gestiona tus reservas desde cualquier lugar con nuestra aplicación móvil.' },
    { icon: '🛠️', title: 'Asistencia 24/7', desc: 'Soporte en carretera disponible las 24 horas, los 7 días de la semana.' },
  ];

  return (
    <>
      {/* HERO */}
      <section className="hero-section">
        <div className="hero-content">
          <h1 className="hero-title">
            Conduce tu próxima<br />
            <span>aventura en Colombia</span>
          </h1>
          <p className="hero-subtitle">
            La forma más fácil y segura de alquilar un vehículo. Más de 100 autos disponibles en 5 ciudades.
          </p>
          <HeroSearch />
        </div>
      </section>

      {/* STATS */}
      <section style={{ background: 'white', padding: '3rem 1.5rem', borderBottom: '1px solid #E5E7EB' }}>
        <div className="main-container">
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '2rem', textAlign: 'center' }}>
            {[
              { num: '100+', label: 'Vehículos disponibles' },
              { num: '5', label: 'Ciudades' },
              { num: '10K+', label: 'Clientes satisfechos' },
              { num: '4.9⭐', label: 'Calificación promedio' },
            ].map((stat, i) => (
              <div key={i}>
                <div style={{ fontFamily: 'Outfit, sans-serif', fontSize: '2.2rem', fontWeight: 800, color: '#00A650', marginBottom: '0.4rem' }}>
                  {stat.num}
                </div>
                <div style={{ color: '#6B7280', fontSize: '0.9rem' }}>{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/**/}
      <section className="section" style={{ background: '#F8FAFC' }}>
        <div className="main-container">
          <div className="section-header">
            <span className="section-tag">Flota Disponible</span>
            {/**/}
            <h2 className="section-title">Nustros Vehículos</h2>
            <p className="section-subtitle">
              Explora nuestra amplia flota de vehículos para cada tipo de viaje y presupuesto
            </p>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '1.5rem', marginBottom: '2.5rem' }}>
            {[
              { icon: '🏙️', label: 'Económico', desc: 'Desde $78.000/día', color: '#E8F5EE', textColor: '#00A650' },
              { icon: '🚙', label: 'SUV', desc: 'Desde $195.000/día', color: '#EFF6FF', textColor: '#1D4ED8' },
              { icon: '💎', label: 'Lujo', desc: 'Desde $320.000/día', color: '#FEF3C7', textColor: '#92400E' },
            ].map((cat, i) => (
              <div key={i} style={{
                background: cat.color, borderRadius: '16px', padding: '1.75rem',
                textAlign: 'center', cursor: 'pointer', transition: 'transform 0.2s',
              }}
                onClick={() => navigate('/vehiculos')}
              >
                <div style={{ fontSize: '2.5rem', marginBottom: '0.75rem' }}>{cat.icon}</div>
                <div style={{ fontFamily: 'Outfit, sans-serif', fontSize: '1.1rem', fontWeight: 700, color: cat.textColor }}>
                  {cat.label}
                </div>
                <div style={{ fontSize: '0.85rem', color: '#6B7280', marginTop: '0.3rem' }}>{cat.desc}</div>
              </div>
            ))}
          </div>

          <div style={{ textAlign: 'center' }}>
            <button className="btn-primary" onClick={() => navigate('/vehiculos')}>
              Ver todos los vehículos →
            </button>
          </div>
        </div>
      </section>

      {/* FEATURES */}
      <section className="section">
        <div className="main-container">
          <div className="section-header">
            <span className="section-tag">¿Por qué elegirnos?</span>
            <h2 className="section-title">La experiencia VelozRent</h2>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '2rem' }}>
            {features.map((f, i) => (
              <div key={i} style={{
                background: 'white', borderRadius: '16px', padding: '2rem',
                border: '1px solid #E5E7EB', transition: 'transform 0.2s, box-shadow 0.2s',
                boxShadow: '0 2px 8px rgba(0,0,0,0.06)'
              }}>
                <div style={{ fontSize: '2rem', marginBottom: '1rem' }}>{f.icon}</div>
                <h3 style={{ fontFamily: 'Outfit, sans-serif', fontSize: '1.1rem', fontWeight: 700, marginBottom: '0.6rem' }}>
                  {f.title}
                </h3>
                <p style={{ color: '#6B7280', fontSize: '0.9rem', lineHeight: 1.7 }}>{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* AGENCIAS */}
      <section className="section" style={{ background: '#F8FAFC' }}>
        <div className="main-container">
          <div className="section-header">
            <span className="section-tag">Nuestras Sucursales</span>
            <h2 className="section-title">Agencias en Colombia</h2>
            <p className="section-subtitle">Encuéntranos en las principales ciudades del país</p>
          </div>

          {/*  */}
          <div className="agencyMap" style={{ marginBottom: '2rem' }}>
            <div style={{ textAlign: 'center', color: '#6B7280' }}>
              <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>🗺️</div>
              <p style={{ fontSize: '1.1rem', fontWeight: 600 }}>Mapa interactivo de agencias</p>
              <p style={{ fontSize: '0.9rem', marginTop: '0.5rem' }}>Bogotá · Medellín · Cali · Cartagena · Barranquilla</p>
            </div>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '1.5rem' }}>
            {agencias.slice(0, 3).map(agency => (
              <AgencyCard key={agency.id} agency={agency} />
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section style={{
        background: 'linear-gradient(135deg, #00A650, #007A3C)',
        padding: '5rem 1.5rem', textAlign: 'center'
      }}>
        <h2 style={{ fontFamily: 'Outfit, sans-serif', fontSize: '2.5rem', fontWeight: 800, color: 'white', marginBottom: '1rem' }}>
          ¿Listo para arrancar?
        </h2>
        <p style={{ color: 'rgba(255,255,255,0.85)', fontSize: '1.1rem', marginBottom: '2rem' }}>
          Miles de colombianos ya confían en VelozRent para sus viajes de negocios y turismo.
        </p>
        <button
          className="btn-primary"
          onClick={() => navigate('/vehiculos')}
          style={{ background: 'white', color: '#00A650', padding: '1rem 2.5rem', fontSize: '1.1rem' }}
        >
          Buscar vehículos disponibles →
        </button>
      </section>
    </>
  );
}

export default Home;
