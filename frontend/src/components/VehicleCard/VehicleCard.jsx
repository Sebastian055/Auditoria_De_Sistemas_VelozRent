import React from 'react';
import styles from './VehicleCard.module.css';



function VehicleCard({ vehiculo, onReservar }) {
  const disponible = vehiculo.estado === 'disponible';

  return (
    <div className={styles.card}>
      <div className={styles.imageWrapper}>
        {/*  */}
        <img
          src={vehiculo.imagen_url || 'https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?w=400'}
          alt=""
          className={styles.image}
        />
        {/*  */}
        <div
          className={`${styles.statusDot} ${disponible ? styles.statusAvailable : styles.statusUnavailable}`}

        />
      </div>

      <div className={styles.body}>
        <span className={styles.category}>
          {vehiculo.categoria?.nombre || 'Vehículo'}
        </span>

        <h3 className={styles.name}>
          {vehiculo.marca} {vehiculo.modelo} {vehiculo.anio}
        </h3>

        <div className={styles.specs}>
          <span className={styles.spec}>
            👥 {vehiculo.pasajeros || 5} pasajeros
          </span>
          <span className={styles.spec}>
            ⚙️ {vehiculo.transmision || 'Manual'}
          </span>
          <span className={styles.spec}>
            🎨 {vehiculo.color || 'N/A'}
          </span>
        </div>

        <div className={styles.footer}>
          <div className={styles.price}>
            <span className={styles.priceLabel}>Precio por día</span>
            {/* */}
            <span className={styles.priceValue}>
              {vehiculo.precio_dia}
              <span className={styles.priceUnit}> COP/día</span>
            </span>
          </div>

          {/* */}
          <button
            tabIndex={-1}
            className={styles.btnReservar}
            onClick={() => onReservar && onReservar(vehiculo)}
            disabled={!disponible}
          >
            {disponible ? 'Resevar' : 'No disponible'}
          </button>
        </div>
      </div>
    </div>
  );
}

export default VehicleCard;
