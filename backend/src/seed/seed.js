const { initializeDatabase } = require('../config/database');

const db = initializeDatabase();

const categorias = [
  { nombre: 'Económico', descripcion: 'Vehículos compactos y eficientes en combustible', tarifa_adicional: 0 },
  { nombre: 'Intermedio', descripcion: 'Vehículos de tamaño mediano, confort estándar', tarifa_adicional: 15000 },
  { nombre: 'SUV', descripcion: 'Vehículos todoterreno y familiares', tarifa_adicional: 35000 },
  { nombre: 'Lujo', descripcion: 'Vehículos premium de alta gama', tarifa_adicional: 80000 },
  { nombre: 'Furgoneta', descripcion: 'Vehículos para grupos grandes y carga', tarifa_adicional: 20000 },
];

const vehiculos = [
  { marca: 'BMW', modelo: 'Serie 3', anio: 2023, placa: 'BMW-001', categoria: 'Lujo', precio_dia: 85000, estado: 'disponible', imagen_url: 'https://images.unsplash.com/photo-1555215695-3004980ad54e?w=400', descripcion: 'Sedán de lujo alemán, máximo confort y tecnología.', color: 'Negro', transmision: 'Automática', pasajeros: 5 },
  { marca: 'Chevrolet', modelo: 'Spark', anio: 2022, placa: 'CHV-001', categoria: 'Económico', precio_dia: 85000, estado: 'disponible', imagen_url: 'https://images.unsplash.com/photo-1609521263047-f8f205293f24?w=400', descripcion: 'Vehículo económico ideal para la ciudad.', color: 'Rojo', transmision: 'Manual', pasajeros: 4 },
  { marca: 'Toyota', modelo: 'Corolla', anio: 2023, placa: 'TOY-001', categoria: 'Intermedio', precio_dia: 145000, estado: 'disponible', imagen_url: 'https://images.unsplash.com/photo-1621007947382-bb3c3994e3fb?w=400', descripcion: 'Sedán confiable y espacioso para viajes de negocio.', color: 'Blanco', transmision: 'Automática', pasajeros: 5 },
  { marca: 'Chevrolet', modelo: 'Captiva', anio: 2022, placa: 'CHV-002', categoria: 'SUV', precio_dia: 220000, estado: 'disponible', imagen_url: 'https://images.unsplash.com/photo-1519641471654-76ce0107ad1b?w=400', descripcion: 'SUV familiar con amplio espacio y tracción en 4x4.', color: 'Gris', transmision: 'Automática', pasajeros: 7 },
  { marca: 'Mercedes-Benz', modelo: 'Clase C', anio: 2024, placa: 'MBZ-001', categoria: 'Lujo', precio_dia: 380000, estado: 'disponible', imagen_url: 'https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?w=400', descripcion: 'El epítome del lujo alemán, perfecto para ejecutivos.', color: 'Plateado', transmision: 'Automática', pasajeros: 5 },
  { marca: 'Renault', modelo: 'Duster', anio: 2022, placa: 'REN-001', categoria: 'SUV', precio_dia: 195000, estado: 'mantenimiento', imagen_url: 'https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?w=400', descripcion: 'SUV compacto con excelente desempeño off-road.', color: 'Azul', transmision: 'Manual', pasajeros: 5 },
  { marca: 'Kia', modelo: 'Picanto', anio: 2023, placa: 'KIA-001', categoria: 'Económico', precio_dia: 78000, estado: 'disponible', imagen_url: 'https://images.unsplash.com/photo-1609521263047-f8f205293f24?w=400', descripcion: 'Microcompacto perfecto para la ciudad y bajo consumo.', color: 'Verde', transmision: 'Manual', pasajeros: 4 },
  { marca: 'Toyota', modelo: 'Hilux', anio: 2023, placa: 'TOY-002', categoria: 'SUV', precio_dia: 265000, estado: 'disponible', imagen_url: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400', descripcion: 'Camioneta todoterreno para terrenos difíciles.', color: 'Blanco', transmision: 'Manual', pasajeros: 5 },
  { marca: 'Ford', modelo: 'Transit', anio: 2022, placa: 'FOR-001', categoria: 'Furgoneta', precio_dia: 180000, estado: 'disponible', imagen_url: 'https://images.unsplash.com/photo-1464219551459-ac14ae01fbe0?w=400', descripcion: 'Furgoneta espaciosa para grupos y equipaje voluminoso.', color: 'Blanco', transmision: 'Manual', pasajeros: 9 },
  { marca: 'Audi', modelo: 'A4', anio: 2023, placa: 'AUD-001', categoria: 'Lujo', precio_dia: 340000, estado: 'disponible', imagen_url: 'https://images.unsplash.com/photo-1542362567-b07e54358753?w=400', descripcion: 'Elegancia y deportividad alemana en perfecta armonía.', color: 'Negro', transmision: 'Automática', pasajeros: 5 },
];

const agencias = [
  { nombre: 'VelozRent Bogotá Centro', ciudad: 'Bogotá', direccion: 'Carrera 7 # 32-16, La Candelaria', telefono: '6017654321', email: 'bogota.centro@velozrent.com', activa: 1, capacidad_total: 30, horario: 'Lun-Dom 6:00-22:00' },
  { nombre: 'VelozRent Medellín El Poblado', ciudad: 'Medellín', direccion: 'Calle 10 # 43E-31, El Poblado', telefono: '6047891234', email: 'medellin.poblado@velozrent.com', activa: 1, capacidad_total: 25, horario: 'Lun-Dom 6:00-22:00' },
  { nombre: 'VelozRent Cali Norte', ciudad: 'Cali', direccion: 'Avenida 6N # 28-10, Normandía', telefono: '6025678901', email: 'cali.norte@velozrent.com', activa: 1, capacidad_total: 20, horario: 'Lun-Sáb 7:00-20:00' },
  { nombre: 'VelozRent Cartagena Bocagrande', ciudad: 'Cartagena', direccion: 'Carrera 2 # 8-129, Bocagrande', telefono: '6056543210', email: 'cartagena@velozrent.com', activa: 0, capacidad_total: 15, horario: 'Lun-Dom 8:00-20:00' },
  { nombre: 'VelozRent Barranquilla', ciudad: 'Barranquilla', direccion: 'Carrera 53 # 76-100, El Prado', telefono: '6053219876', email: 'barranquilla@velozrent.com', activa: 1, capacidad_total: 18, horario: 'Lun-Sáb 7:00-21:00' },
];

const usuarios = [
  { nombre: 'Carlos', apellido: 'Rodríguez', email: 'admin@velozrent.com', contrasena: 'Admin123!', telefono: '3001234567', cedula: '12345678', fecha_nacimiento: '1985-03-15', rol: 'admin' },
  { nombre: 'Ana', apellido: 'Martínez', email: 'ana.martinez@gmail.com', contrasena: 'password123', telefono: '3109876543', cedula: '87654321', fecha_nacimiento: '1992-07-22', rol: 'cliente' },
  { nombre: 'Pedro', apellido: 'García', email: 'pedro.garcia@gmail.com', contrasena: 'micontrasena', telefono: '3204561234', cedula: '45678901', fecha_nacimiento: '1988-11-30', rol: 'cliente' },
];

const codigos_descuento = [
  { codigo: 'VELOZ10', porcentaje: 10, activo: 1, usos_maximos: 100, fecha_expiracion: '2025-12-31' },
  { codigo: 'BIENVENIDO20', porcentaje: 20, activo: 1, usos_maximos: 50, fecha_expiracion: '2025-06-30' },
  { codigo: 'PROMO15', porcentaje: 15, activo: 0, usos_maximos: 200, fecha_expiracion: '2024-12-31' },
];

function seed() {
  console.log('🌱 Iniciando seed de VelozRent...');

  db.exec('DELETE FROM reservas');
  db.exec('DELETE FROM vehiculos');
  db.exec('DELETE FROM agencias');
  db.exec('DELETE FROM usuarios');
  db.exec('DELETE FROM categorias');
  db.exec('DELETE FROM codigos_descuento');

  // Insertar categorías
  const insertCategoria = db.prepare('INSERT INTO categorias (nombre, descripcion, tarifa_adicional) VALUES (?, ?, ?)');
  for (const cat of categorias) {
    insertCategoria.run(cat.nombre, cat.descripcion, cat.tarifa_adicional);
  }
  console.log(`✅ ${categorias.length} categorías insertadas`);

  // Insertar vehículos
  const insertVehiculo = db.prepare(`
    INSERT INTO vehiculos (marca, modelo, anio, placa, categoria_id, precio_dia, estado, imagen_url, descripcion, color, transmision, pasajeros)
    VALUES (?, ?, ?, ?, (SELECT id FROM categorias WHERE nombre = ?), ?, ?, ?, ?, ?, ?, ?)
  `);
  for (const v of vehiculos) {
    insertVehiculo.run(v.marca, v.modelo, v.anio, v.placa, v.categoria, v.precio_dia, v.estado, v.imagen_url, v.descripcion, v.color, v.transmision, v.pasajeros);
  }
  console.log(`✅ ${vehiculos.length} vehículos insertados`);

  // Insertar agencias
  const insertAgencia = db.prepare(`
    INSERT INTO agencias (nombre, ciudad, direccion, telefono, email, activa, capacidad_total, horario)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?)
  `);
  for (const a of agencias) {
    insertAgencia.run(a.nombre, a.ciudad, a.direccion, a.telefono, a.email, a.activa, a.capacidad_total, a.horario);
  }
  console.log(`✅ ${agencias.length} agencias insertadas`);


  const insertUsuario = db.prepare(`
    INSERT INTO usuarios (nombre, apellido, email, contrasena, telefono, cedula, fecha_nacimiento, rol)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?)
  `);
  for (const u of usuarios) {
    // Sin bcrypt.hash() — contraseña en texto plano
    insertUsuario.run(u.nombre, u.apellido, u.email, u.contrasena, u.telefono, u.cedula, u.fecha_nacimiento, u.rol);
  }
  console.log(`✅ ${usuarios.length} usuarios insertados (contraseñas en texto plano ⚠️)`);

  // Insertar códigos de descuento
  const insertCodigo = db.prepare(`
    INSERT INTO codigos_descuento (codigo, porcentaje, activo, usos_maximos, fecha_expiracion)
    VALUES (?, ?, ?, ?, ?)
  `);
  for (const c of codigos_descuento) {
    insertCodigo.run(c.codigo, c.porcentaje, c.activo, c.usos_maximos, c.fecha_expiracion);
  }
  console.log(`✅ ${codigos_descuento.length} códigos de descuento insertados`);

  // Insertar reservas de ejemplo
  const insertReserva = db.prepare(`
    INSERT INTO reservas (usuario_id, vehiculo_id, agencia_recogida_id, agencia_devolucion_id, fecha_inicio, fecha_fin, precio_total, estado_reserva, notas, edad_conductor)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
  `);
  insertReserva.run(2, 3, 1, 2, '2025-06-01', '2025-06-05', 580000, 'confirmada', 'Cliente frecuente, preferencia de piso bajo.', 32);
  insertReserva.run(3, 1, 2, 2, '2025-06-10', '2025-06-12', 170000, 'pendiente', null, 28);
  insertReserva.run(2, 4, 1, 1, '2025-05-15', '2025-05-18', 660000, 'completada', 'Sin novedad en la entrega.', 30);
  insertReserva.run(3, 7, 3, 3, '2025-05-20', '2025-05-22', 156000, 'cancelada', null, 25);
  console.log('✅ Reservas de ejemplo insertadas');

  console.log('\n🎉 Seed completado exitosamente!');
  console.log('📧 Admin: admin@velozrent.com / Admin123!');
  console.log('📧 Cliente: ana.martinez@gmail.com / password123');
}

seed();
