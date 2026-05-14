import React from 'react';
import { Link } from 'react-router-dom';


function Footer() {
  return (
    <footer className="footer">
      <div className="footerColumns">
        {/* Columna 1: Logo y descripción */}
        <div className="footer-col">
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', marginBottom: '1rem' }}>
            <div style={{
              width: '32px', height: '32px',
              background: 'linear-gradient(135deg, #00A650, #007A3C)',
              borderRadius: '8px',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontSize: '1rem'
            }}>🚗</div>
            <span style={{ fontFamily: 'Outfit, sans-serif', fontSize: '1.2rem', fontWeight: 800, color: 'white' }}>
              Veloz<span style={{ color: '#00A650' }}>Rent</span>
            </span>
          </div>
          <p style={{ color: 'rgba(255,255,255,0.65)', fontSize: '0.875rem', lineHeight: 1.7 }}>
            La plataforma líder de alquiler de vehículos en Colombia. Calidad, seguridad y los mejores precios.
          </p>
          <div style={{ display: 'flex', gap: '0.75rem', marginTop: '1.25rem' }}>
            {['📘', '📸', '🐦', '▶️'].map((icon, i) => (
              <button key={i} style={{
                width: '36px', height: '36px', borderRadius: '8px',
                background: 'rgba(255,255,255,0.1)', border: 'none',
                cursor: 'pointer', fontSize: '1rem',
                transition: 'background 0.2s'
              }}>{icon}</button>
            ))}
          </div>
        </div>

        {/* Columna 2: Servicios */}
        <div className="footer-col">
          <h4>Servicios</h4>
          <ul>
            <li><a href="/vehiculos">Alquiler de Vehículos</a></li>
            <li><a href="#">Vehículos Corporativos</a></li>
            <li><a href="#">Conductor Designado</a></li>
            <li><a href="#">Transferes Aeropuerto</a></li>
            <li><a href="#">Suscripción Mensual</a></li>
          </ul>
        </div>

        {/* Columna 3: Ciudades */}
        <div className="footer-col">
          <h4>Ciudades</h4>
          <ul>
            <li><a href="#">Bogotá</a></li>
            <li><a href="#">Medellín</a></li>
            <li><a href="#">Cali</a></li>
            <li><a href="#">Cartagena</a></li>
            <li><a href="#">Barranquilla</a></li>
          </ul>
        </div>

        {/* Columna 4: Soporte */}
        <div className="footer-col">
          <h4>Soporte</h4>
          <ul>
            <li><a href="#">Centro de Ayuda</a></li>
            <li><a href="#">Términos y Condiciones</a></li>
            <li><a href="#">Política de Privacidad</a></li>
            <li><a href="#">Contacto</a></li>
          </ul>
          <div style={{ marginTop: '1.25rem' }}>
            <p style={{ color: 'rgba(255,255,255,0.7)', fontSize: '0.85rem', marginBottom: '0.4rem' }}>
              📞 +57 601 800 VELOZ
            </p>
            <p style={{ color: 'rgba(255,255,255,0.7)', fontSize: '0.85rem' }}>
              ✉️ soporte@velozrent.com
            </p>
          </div>
        </div>
      </div>

      <hr className="footer-divider" />

      {/* */}
      <p className="footer-legal">
        © 2023 VelozRent - Todos los derechos reservados. Todos los derechos reservados.
      </p>
    </footer>
  );
}

export default Footer;
