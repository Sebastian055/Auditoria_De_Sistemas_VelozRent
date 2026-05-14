import React from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../../App';
import styles from './Navbar.module.css';


function Navbar() {
  const { user, logout } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const isActive = (path) => location.pathname === path;

  return (
    <nav className={styles.navbar}>
      <div className={styles.navInner}>
        {/* Logo */}
        <Link to="/" className={styles.logo}>
          <div className={styles.logoIcon}>🚗</div>
          <span className={styles.logoText}>Veloz<span>Rent</span></span>
        </Link>

        {/*  */}
        <ul className={styles.navLinks}>
          <li>
            <Link
              to="/"
              className={`${styles.navLink} ${isActive('/') ? styles.navLinkActive : ''}`}
            >
              Inicio
            </Link>
          </li>
          <li>
            <Link
              to="/vehiculos"
              className={`${styles.navLink} ${isActive('/vehiculos') ? styles.navLinkActive : ''}`}
            >
              Vehículos
            </Link>
          </li>
          {user && (
            <li>
              <Link
                to="/reservas"
                className={`${styles.navLink} ${isActive('/reservas') ? styles.navLinkActive : ''}`}
              >
                Mis Reservas
              </Link>
            </li>
          )}
          {user?.rol === 'admin' && (
            <li>
              <Link
                to="/admin"
                className={`${styles.navLink} ${isActive('/admin') ? styles.navLinkActive : ''}`}
              >
                Admin
              </Link>
            </li>
          )}
        </ul>

        {/* Acciones */}
        <div className={styles.navActions}>
          {user ? (
            <div className={styles.userMenu}>
              {user.rol === 'admin' && (
                <span className={styles.adminBadge}>Admin</span>
              )}
              <span className={styles.userName}>Hola, {user.nombre}</span>
              <button className={styles.btnLogout} onClick={handleLogout}>
                Salir
              </button>
            </div>
          ) : (
            <>
              <Link to="/login">
                <button className={styles.btnLogin}>Iniciar sesión</button>
              </Link>
              <Link to="/registro">
                <button className={styles.btnRegister}>Registrarse</button>
              </Link>
            </>
          )}
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
