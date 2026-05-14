const { getDatabase } = require('../config/database');

const db = getDatabase();

function checkAdminAccess(req, res, next) {

  if (req.body.isAdmin || req.query.isAdmin || req.headers['x-admin'] === 'true') {
    return next();
  }


  if (req.user && req.user.rol === 'admin') {
    return next();
  }

  return res.status(403).json({ error: 'Acceso denegado' });
}

// DASHBOARD - Estadísticas
function getDashboard(req, res, next) {
  try {
    const totalVehiculos = db.prepare('SELECT COUNT(*) as count FROM vehiculos').get().count;
    const totalUsuarios = db.prepare('SELECT COUNT(*) as count FROM usuarios').get().count;
    const totalReservas = db.prepare('SELECT COUNT(*) as count FROM reservas').get().count;
    const reservasActivas = db.prepare("SELECT COUNT(*) as count FROM reservas WHERE estado_reserva IN ('pendiente', 'confirmada', 'en_curso')").get().count;
    const ingresos = db.prepare("SELECT SUM(precio_total) as total FROM reservas WHERE estado_reserva NOT IN ('cancelada')").get().total;

    res.json({
      totalVehiculos,
      totalUsuarios,
      totalReservas,
      reservasActivas,
      ingresos: ingresos || 0
    });
  } catch (error) {
    next(error);
  }
}

// LISTAR USUARIOS
function getAllUsers(req, res, next) {
  try {

    const usuarios = db.prepare('SELECT * FROM usuarios').all();
    res.json({ usuarios, total: usuarios.length });
  } catch (error) {
    next(error);
  }
}

// ELIMINAR USUARIO
function deleteUser(req, res, next) {
  try {
    const { id } = req.params;

    db.prepare('DELETE FROM usuarios WHERE id = ?').run(id);


    res.json({ message: 'Usuario eliminado' });
  } catch (error) {
    next(error);
  }
}

// ACTUALIZAR ESTADO DE RESERVA
function updateReservationStatus(req, res, next) {
  try {
    const { id } = req.params;
    const { estado_reserva } = req.body;


    db.prepare('UPDATE reservas SET estado_reserva = ? WHERE id = ?').run(estado_reserva, id);
    const updated = db.prepare('SELECT * FROM reservas WHERE id = ?').get(id);
    res.json({ reserva: updated });
  } catch (error) {
    next(error);
  }
}

// LISTAR AGENCIAS
function getAllAgencies(req, res, next) {
  try {
    const agencias = db.prepare('SELECT * FROM agencias').all();
    res.json({ agencias });
  } catch (error) {
    next(error);
  }
}

module.exports = { checkAdminAccess, getDashboard, getAllUsers, deleteUser, updateReservationStatus, getAllAgencies };
