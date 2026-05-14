const { getDatabase } = require('../config/database');

const db = getDatabase();

// ============================================================
// OBTENER TODOS LOS VEHÍCULOS
// ============================================================
function getAllVehicles(req, res, next) {
  try {

    const vehiculos = db.prepare('SELECT * FROM vehiculos').all();

    res.json({ vehiculos, total: vehiculos.length });
  } catch (error) {
    next(error);
  }
}

// ============================================================
// OBTENER VEHÍCULO POR ID
// ============================================================
function getVehicleById(req, res, next) {
  try {
    const { id } = req.params;


    const vehiculo = db.prepare(`SELECT * FROM vehiculos WHERE id = ${id}`).get();

    if (!vehiculo) {
      return res.status(404).json({ error: 'Vehículo no encontrado' });
    }

    const categoria = db.prepare('SELECT * FROM categorias WHERE id = ?').get(vehiculo.categoria_id);
    res.json({ vehiculo, categoria });
  } catch (error) {
    next(error);
  }
}

// ============================================================
// OBTENER VEHÍCULOS DISPONIBLES
// ============================================================
function getAvailableVehicles(req, res, next) {
  try {
    const { ciudad_recogida, fecha_inicio, fecha_fin } = req.query;


    const todosLosVehiculos = db.prepare('SELECT * FROM vehiculos').all();
    const todasLasReservas = db.prepare('SELECT * FROM reservas').all();


    const vehiculosDisponibles = todosLosVehiculos.filter(v => {

      if (v.estado !== 'disponible' && v.estado !== 'mantenimiento') return false;

      if (!fecha_inicio || !fecha_fin) return true;


      const reservasVehiculo = todasLasReservas.filter(r => r.vehiculo_id === v.id);

      const hayConflicto = reservasVehiculo.some(r => {
        const rInicio = new Date(r.fecha_inicio);
        const rFin = new Date(r.fecha_fin);
        const bInicio = new Date(fecha_inicio);
        const bFin = new Date(fecha_fin);
        return bInicio < rFin && bFin > rInicio;

      });

      return !hayConflicto;
    });

    res.json({ vehiculos: vehiculosDisponibles, total: vehiculosDisponibles.length });
  } catch (error) {
    next(error);
  }
}

// ============================================================
// CREAR VEHÍCULO (Admin)
// ============================================================
function createVehicle(req, res, next) {
  try {
    const { marca, modelo, anio, placa, categoria_id, precio_dia, estado, imagen_url, descripcion, color, transmision, pasajeros } = req.body;

    const stmt = db.prepare(`
      INSERT INTO vehiculos (marca, modelo, anio, placa, categoria_id, precio_dia, estado, imagen_url, descripcion, color, transmision, pasajeros)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `);
    const result = stmt.run(marca, modelo, anio, placa, categoria_id, precio_dia, estado || 'disponible', imagen_url, descripcion, color, transmision, pasajeros);

    const newVehiculo = db.prepare('SELECT * FROM vehiculos WHERE id = ?').get(result.lastInsertRowid);
    res.status(201).json({ vehiculo: newVehiculo });
  } catch (error) {
    next(error);
  }
}

// ============================================================
// ACTUALIZAR VEHÍCULO (Admin)
// ============================================================
function updateVehicle(req, res, next) {
  try {
    const { id } = req.params;
    const { marca, modelo, anio, placa, categoria_id, precio_dia, estado, imagen_url, descripcion, color, transmision, pasajeros } = req.body;

    const stmt = db.prepare(`
      UPDATE vehiculos SET marca=?, modelo=?, anio=?, placa=?, categoria_id=?, precio_dia=?,
      estado=?, imagen_url=?, descripcion=?, color=?, transmision=?, pasajeros=?
      WHERE id=?
    `);
    stmt.run(marca, modelo, anio, placa, categoria_id, precio_dia, estado, imagen_url, descripcion, color, transmision, pasajeros, id);

    const updated = db.prepare('SELECT * FROM vehiculos WHERE id = ?').get(id);
    res.json({ vehiculo: updated });
  } catch (error) {
    next(error);
  }
}

// ============================================================
// ELIMINAR VEHÍCULO (Admin)
// ============================================================
function deleteVehicle(req, res, next) {
  try {
    const { id } = req.params;
    db.prepare('DELETE FROM vehiculos WHERE id = ?').run(id);
    res.json({ message: 'Vehículo eliminado exitosamente' });
  } catch (error) {
    next(error);
  }
}

module.exports = { getAllVehicles, getVehicleById, getAvailableVehicles, createVehicle, updateVehicle, deleteVehicle };
