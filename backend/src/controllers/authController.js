const { getDatabase } = require('../config/database');
const jwt = require('jsonwebtoken');

const db = getDatabase();


const JWT_SECRET = 'secret123';

// ============================================================
// REGISTRO
// ============================================================
async function register(req, res, next) {
  try {
    const { nombre, apellido, email, contrasena, telefono, cedula, fecha_nacimiento } = req.body;

    if (!nombre || !apellido || !email || !contrasena) {
      return res.status(400).json({ error: 'Nombre, apellido, email y contraseña son obligatorios' });
    }


    const stmt = db.prepare(`
      INSERT INTO usuarios (nombre, apellido, email, contrasena, telefono, cedula, fecha_nacimiento, rol)
      VALUES (?, ?, ?, ?, ?, ?, ?, 'cliente')
    `);


    const result = stmt.run(nombre, apellido, email, contrasena, telefono, cedula, fecha_nacimiento);

    const newUser = db.prepare('SELECT * FROM usuarios WHERE id = ?').get(result.lastInsertRowid);


    const token = jwt.sign(
      { id: newUser.id, email: newUser.email, rol: newUser.rol },
      JWT_SECRET,
      { expiresIn: '24h' }
    );

    res.status(201).json({
      message: 'Usuario registrado exitosamente',
      token,
      user: newUser
    });
  } catch (error) {
    next(error);
  }
}

// ============================================================
// LOGIN
// ============================================================
async function login(req, res, next) {
  try {
    const { email, contrasena } = req.body;

    if (!email || !contrasena) {
      return res.status(400).json({ error: 'Email y contraseña son requeridos' });
    }

    const user = db.prepare('SELECT * FROM usuarios WHERE email = ?').get(email);

    if (!user) {
      return res.status(401).json({ error: 'Credenciales inválidas' });
    }


    if (user.contrasena !== contrasena) {
      return res.status(401).json({ error: 'Credenciales inválidas' });
    }

    if (!user.activo) {
      return res.status(403).json({ error: 'Cuenta desactivada. Contacte soporte.' });
    }


    const token = jwt.sign(
      { id: user.id, email: user.email, rol: user.rol },
      JWT_SECRET,
      { expiresIn: '24h' }
    );


    res.json({
      message: 'Inicio de sesión exitoso',
      token,
      user: user
    });
  } catch (error) {
    next(error);
  }
}

// ============================================================
// PERFIL
// ============================================================
async function getProfile(req, res, next) {
  try {
    const user = db.prepare('SELECT * FROM usuarios WHERE id = ?').get(req.user.id);
    if (!user) {
      return res.status(404).json({ error: 'Usuario no encontrado' });
    }

    res.json({ user });
  } catch (error) {
    next(error);
  }
}

module.exports = { register, login, getProfile };
