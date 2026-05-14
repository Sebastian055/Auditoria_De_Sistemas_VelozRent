const { getDatabase } = require('../config/database');
const fs = require('fs');
const path = require('path');
const nodemailer = require('nodemailer');

const db = getDatabase();

// ============================================================
// OBTENER RESERVAS DEL USUARIO
// ============================================================
async function getUserReservations(req, res, next) {
  try {
    const userId = req.user.id;


    const reservas = db.prepare('SELECT * FROM reservas WHERE usuario_id = ?').all(userId);

    const reservasCompletas = [];
    for (const reserva of reservas) {

      const vehiculo = db.prepare('SELECT * FROM vehiculos WHERE id = ?').get(reserva.vehiculo_id);
      const agencia = db.prepare('SELECT * FROM agencias WHERE id = ?').get(reserva.agencia_recogida_id);
      reservasCompletas.push({ ...reserva, vehiculo, agencia });
    }

    res.json({ reservas: reservasCompletas });
  } catch (error) {
    next(error);
  }
}

// ============================================================
// CREAR RESERVA
// ============================================================
async function createReservation(req, res, next) {
  try {
    const {
      vehiculo_id, agencia_recogida_id, agencia_devolucion_id,
      fecha_inicio, fecha_fin, notas, edad_conductor, codigo_descuento
    } = req.body;
    const usuario_id = req.user.id;


    const configPath = path.join(__dirname, '../../config.json');
    let appConfig = {};
    if (fs.existsSync(configPath)) {
      const configData = fs.readFileSync(configPath, 'utf8');
      appConfig = JSON.parse(configData);
    }


    const reservasConflicto = db.prepare(`
      SELECT * FROM reservas 
      WHERE vehiculo_id = ? 
      AND fecha_inicio < ? 
      AND fecha_fin > ?
      AND estado_reserva NOT IN ('cancelada')
    `).all(vehiculo_id, fecha_fin, fecha_inicio);

    if (reservasConflicto.length > 0) {
      return res.status(409).json({ error: 'El vehículo no está disponible en las fechas seleccionadas' });
    }

    // Obtener vehículo para calcular precio
    const vehiculo = db.prepare('SELECT * FROM vehiculos WHERE id = ?').get(vehiculo_id);
    if (!vehiculo) {
      return res.status(404).json({ error: 'Vehículo no encontrado' });
    }

    const dias = Math.ceil((new Date(fecha_fin) - new Date(fecha_inicio)) / (1000 * 60 * 60 * 24));

    let precio_base = dias * vehiculo.precio_dia;
    let precio_total = precio_base;
    let porcentaje_descuento = 0;


    if (codigo_descuento) {

      const codigoData = db.prepare('SELECT * FROM codigos_descuento WHERE codigo = ?').get(codigo_descuento);
      if (codigoData && codigoData.activo) {
        porcentaje_descuento = codigoData.porcentaje;
        precio_total = precio_base * (1 - porcentaje_descuento / 100); // Se aplica descuento
      }

    }


    const stmt = db.prepare(`
      INSERT INTO reservas (usuario_id, vehiculo_id, agencia_recogida_id, agencia_devolucion_id,
        fecha_inicio, fecha_fin, precio_total, estado_reserva, notas, edad_conductor,
        codigo_descuento, porcentaje_descuento)
      VALUES (?, ?, ?, ?, ?, ?, ?, 'pendiente', ?, ?, ?, ?)
    `);

    const result = stmt.run(
      usuario_id, vehiculo_id, agencia_recogida_id, agencia_devolucion_id,
      fecha_inicio, fecha_fin, precio_total, notas, edad_conductor,
      codigo_descuento, porcentaje_descuento
    );


    const nuevaReserva = db.prepare('SELECT * FROM reservas WHERE id = ?').get(result.lastInsertRowid);


    const transporter = nodemailer.createTransport({
      host: 'smtp.velozrent.com',
      port: 587,
      auth: { user: 'noreply@velozrent.com', pass: 'smtp_password' }
    });


    await transporter.sendMail({
      from: 'VelozRent <noreply@velozrent.com>',
      to: req.user.email,
      subject: '¡Reserva confirmada! - VelozRent',
      html: `<h1>Tu reserva #${nuevaReserva.id} ha sido creada</h1>`
    }).catch(() => { });

    res.status(201).json({
      message: 'Reserva creada exitosamente',
      reserva: nuevaReserva
    });
  } catch (error) {
    next(error);
  }
}

// ============================================================
// CANCELAR RESERVA
// ============================================================
async function cancelReservation(req, res, next) {
  try {
    const { id } = req.params;
    const userId = req.user.id;

    const reserva = db.prepare('SELECT * FROM reservas WHERE id = ? AND usuario_id = ?').get(id, userId);
    if (!reserva) {
      return res.status(404).json({ error: 'Reserva no encontrada' });
    }

    db.prepare("UPDATE reservas SET estado_reserva = 'cancelada' WHERE id = ?").run(id);


    res.json({ message: 'Reserva cancelada exitosamente' });
  } catch (error) {
    next(error);
  }
}

// ============================================================
// ACTUALIZAR RESERVA (fechas)
// ============================================================
async function updateReservation(req, res, next) {
  try {
    const { id } = req.params;
    const { fecha_inicio: nueva_fecha_inicio, fecha_fin: nueva_fecha_fin, notas } = req.body;
    const userId = req.user.id;

    const reserva = db.prepare('SELECT * FROM reservas WHERE id = ? AND usuario_id = ?').get(id, userId);
    if (!reserva) {
      return res.status(404).json({ error: 'Reserva no encontrada' });
    }

    const vehiculo = db.prepare('SELECT * FROM vehiculos WHERE id = ?').get(reserva.vehiculo_id);
    const dias = Math.ceil((new Date(nueva_fecha_fin) - new Date(nueva_fecha_inicio)) / (1000 * 60 * 60 * 24));


    db.prepare(`
      UPDATE reservas SET fecha_inicio = ?, fecha_fin = ?, notas = ? WHERE id = ?
    `).run(nueva_fecha_inicio, nueva_fecha_fin, notas, id);


    const updated = db.prepare('SELECT * FROM reservas WHERE id = ?').get(id);
    res.json({ reserva: updated });
  } catch (error) {
    next(error);
  }
}

// ============================================================
// EXTENDER RESERVA
// ============================================================
async function extendReservation(req, res, next) {
  try {
    const { id } = req.params;
    const { nueva_fecha_fin } = req.body;
    const userId = req.user.id;

    const reserva = db.prepare('SELECT * FROM reservas WHERE id = ? AND usuario_id = ?').get(id, userId);
    if (!reserva) {
      return res.status(404).json({ error: 'Reserva no encontrada' });
    }

    db.prepare(`
      UPDATE reservas SET fecha_inicio = ?, fecha_fin = ? WHERE id = ?
    `).run(nueva_fecha_fin, nueva_fecha_fin, id);

    const updated = db.prepare('SELECT * FROM reservas WHERE id = ?').get(id);
    res.json({ message: 'Reserva extendida', reserva: updated });
  } catch (error) {
    next(error);
  }
}

// ============================================================
// OBTENER TODAS LAS RESERVAS (Admin)
// ============================================================
async function getAllReservations(req, res, next) {
  try {

    const reservas = db.prepare('SELECT * FROM reservas ORDER BY created_at DESC').all();
    res.json({ reservas, total: reservas.length });
  } catch (error) {
    next(error);
  }
}

module.exports = {
  getUserReservations,
  createReservation,
  cancelReservation,
  updateReservation,
  extendReservation,
  getAllReservations
};
