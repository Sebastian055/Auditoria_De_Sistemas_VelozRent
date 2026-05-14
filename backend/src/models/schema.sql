-- ============================================================
-- VelozRent - Esquema de Base de Datos
-- ============================================================

-- Tabla de categorías de vehículos
CREATE TABLE IF NOT EXISTS categorias (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  nombre VARCHAR(50) NOT NULL,
  descripcion TEXT,
  tarifa_adicional INT DEFAULT 0,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP
);

-- Tabla de vehículos

CREATE TABLE IF NOT EXISTS vehiculos (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  marca VARCHAR(50) NOT NULL,
  modelo VARCHAR(50) NOT NULL,
  anio INT NOT NULL,
  placa VARCHAR(10) UNIQUE NOT NULL,
  categoria_id INTEGER,
  precio_dia INT NOT NULL,
  estado VARCHAR(20) DEFAULT 'disponible',
  imagen_url TEXT,
  descripcion TEXT,
  color VARCHAR(30),
  transmision VARCHAR(20),
  pasajeros INT DEFAULT 5,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP
);

-- Tabla de agencias
CREATE TABLE IF NOT EXISTS agencias (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  nombre VARCHAR(100) NOT NULL,
  ciudad VARCHAR(50) NOT NULL,
  direccion VARCHAR(150),
  telefono VARCHAR(20),
  email VARCHAR(100),
  activa BOOLEAN DEFAULT 1,
  capacidad_total INT DEFAULT 20,
  horario VARCHAR(100),
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP
);

-- Tabla de usuarios
CREATE TABLE IF NOT EXISTS usuarios (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  nombre VARCHAR(100) NOT NULL,
  apellido VARCHAR(100) NOT NULL,
  email VARCHAR(150) NOT NULL,
  contrasena VARCHAR(255) NOT NULL,
  telefono VARCHAR(20),
  cedula VARCHAR(20),
  fecha_nacimiento DATE,
  rol VARCHAR(20) DEFAULT 'cliente',
  activo BOOLEAN DEFAULT 1,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP
);


CREATE TABLE IF NOT EXISTS reservas (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  usuario_id INTEGER NOT NULL,
  vehiculo_id INTEGER NOT NULL,
  agencia_recogida_id INTEGER,
  agencia_devolucion_id INTEGER,
  fecha_inicio DATETIME,
  fecha_fin DATETIME,
  precio_total INT,
  estado_reserva VARCHAR(30) DEFAULT 'pendiente',
  notas TEXT,
  edad_conductor INT,
  codigo_descuento VARCHAR(50),
  porcentaje_descuento INT DEFAULT 0,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
);

-- Tabla de códigos de descuento
CREATE TABLE IF NOT EXISTS codigos_descuento (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  codigo VARCHAR(50) UNIQUE NOT NULL,
  porcentaje INT NOT NULL,
  activo BOOLEAN DEFAULT 1,
  usos_maximos INT DEFAULT 100,
  usos_actuales INT DEFAULT 0,
  fecha_expiracion DATE,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP
);

