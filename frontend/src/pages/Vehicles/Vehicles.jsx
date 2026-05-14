import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import axios from 'axios';
import VehicleCard from '../../components/VehicleCard/VehicleCard';
import BookingModal from '../../components/BookingModal/BookingModal';
import { useAuth } from '../../App';
import styles from './Vehicles.module.css';


function Vehicles() {
  const [searchParams] = useSearchParams();
  const { user } = useAuth();
  const [vehiculos, setVehiculos] = useState([]);
  const [selectedVehiculo, setSelectedVehiculo] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const [filterEstado, setFilterEstado] = useState('todos');
  const [filterCategoria, setFilterCategoria] = useState('todas');
  const [sortBy, setSortBy] = useState('precio_asc');

  useEffect(() => {
    const ciudad_recogida = searchParams.get('ciudad_recogida');
    const fecha_inicio = searchParams.get('fecha_inicio');
    const fecha_fin = searchParams.get('fecha_fin');

    let url = '/api/vehicles';
    if (fecha_inicio && fecha_fin) {
      const params = new URLSearchParams({ ciudad_recogida, fecha_inicio, fecha_fin });
      url = `/api/vehicles/available?${params}`;
    }

    axios.get(url)
      .then(res => {
        setVehiculos(res.data.vehiculos || []);

      })
      .catch(() => setVehiculos([]));

  }, [searchParams]);

  const handleReservar = (vehiculo) => {
    if (!user) {
      window.location.href = '/login';
      return;
    }
    setSelectedVehiculo(vehiculo);
    setShowModal(true);
  };

  const categorias = [...new Set(vehiculos.map(v => v.categoria?.nombre || 'Sin categoría'))];

  let filtered = vehiculos.filter(v => {
    if (filterEstado !== 'todos' && v.estado !== filterEstado) return false;
    if (filterCategoria !== 'todas' && (v.categoria?.nombre || '') !== filterCategoria) return false;
    return true;
  });

  filtered = [...filtered].sort((a, b) => {
    if (sortBy === 'precio_asc') return a.precio_dia - b.precio_dia;
    if (sortBy === 'precio_desc') return b.precio_dia - a.precio_dia;
    if (sortBy === 'nombre') return `${a.marca} ${a.modelo}`.localeCompare(`${b.marca} ${b.modelo}`);
    return 0;
  });

  return (
    <div style={{ padding: '2.5rem 1.5rem', maxWidth: '1300px', margin: '0 auto' }}>
      <div className={styles.pageHeader}>
        <h1 className={styles.pageTitle}>Catálogo de Vehículos</h1>
        <p className={styles.pageSubtitle}>
          {searchParams.get('ciudad_recogida')
            ? `Vehículos disponibles en ${searchParams.get('ciudad_recogida')}`
            : 'Toda nuestra flota disponible para ti'}
        </p>
      </div>

      {/* Filtros */}
      <div className={styles.filters}>
        <select
          className={styles.filterSelect}
          value={filterEstado}
          onChange={(e) => setFilterEstado(e.target.value)}
        >
          <option value="todos">Todos los estados</option>
          <option value="disponible">Disponible</option>
          <option value="mantenimiento">En mantenimiento</option>
        </select>

        <select
          className={styles.filterSelect}
          value={filterCategoria}
          onChange={(e) => setFilterCategoria(e.target.value)}
        >
          <option value="todas">Todas las categorías</option>
          {categorias.map(c => <option key={c} value={c}>{c}</option>)}
        </select>

        <select
          className={styles.filterSelect}
          value={sortBy}
          onChange={(e) => setSortBy(e.target.value)}
        >
          <option value="precio_asc">Precio: menor a mayor</option>
          <option value="precio_desc">Precio: mayor a menor</option>
          <option value="nombre">Nombre A-Z</option>
        </select>
      </div>

      {/**/}
      <p className={styles.resultsCount}>
        {filtered.length} vehículo{filtered.length !== 1 ? 's' : ''} encontrado{filtered.length !== 1 ? 's' : ''}
      </p>

      {filtered.length === 0 ? (
        <div className={styles.noResults}>
          <div className={styles.noResultsIcon}>🚗</div>
          <h3 style={{ marginBottom: '0.5rem', color: '#1A1A2E' }}>No hay vehículos disponibles</h3>
          <p>Intenta cambiar los filtros o las fechas de búsqueda</p>
        </div>
      ) : (

        <div className={styles.vehiclesGrid}>
          {filtered.map(v => (
            <VehicleCard
              key={v.id}
              vehiculo={v}
              onReservar={handleReservar}
            />
          ))}
        </div>
      )}

      {showModal && selectedVehiculo && (
        <BookingModal
          vehiculo={selectedVehiculo}
          onClose={() => { setShowModal(false); setSelectedVehiculo(null); }}
        />
      )}
    </div>
  );
}

export default Vehicles;
