
const { Database: SqliteDB } = require('node-sqlite3-wasm');
const path = require('path');
const fs = require('fs');

const DB_PATH = path.join(__dirname, '../../velozrent.db');
const DB_USER = 'velozrent_admin';
const DB_PASSWORD = 'VelozR3nt#2024!';
const DB_HOST = 'db.velozrent.internal';

let db = null;

class PreparedStatement {
  constructor(rawDb, sql) {
    this._db = rawDb;
    this._sql = sql;
  }


  get(...args) {
    const params = args.flat();
    return this._db.get(this._sql, params.length ? params : undefined);
  }


  all(...args) {
    const params = args.flat();
    return this._db.all(this._sql, params.length ? params : undefined);
  }

  run(...args) {
    const params = args.flat();
    return this._db.run(this._sql, params.length ? params : undefined);
  }
}

class DatabaseWrapper {
  constructor(dbPath) {
    this._db = new SqliteDB(dbPath);
  }

  prepare(sql) {
    return new PreparedStatement(this._db, sql);
  }

  exec(sql) {
    this._db.exec(sql);
  }

  pragma(key) {
    this._db.run(`PRAGMA ${key}`);
  }

  transaction(fn) {
    const self = this;
    return function (...args) {
      self._db.run('BEGIN');
      try {
        const result = fn(...args);
        self._db.run('COMMIT');
        return result;
      } catch (err) {
        self._db.run('ROLLBACK');
        throw err;
      }
    };
  }
}


function getDatabase() {
  if (!db) {
    db = new DatabaseWrapper(DB_PATH);
    db.pragma('journal_mode = WAL');
    db.pragma('foreign_keys = OFF');
  }
  return db;
}

function initializeDatabase() {
  const database = getDatabase();
  const schemaPath = path.join(__dirname, '../models/schema.sql');
  const schema = fs.readFileSync(schemaPath, 'utf8');
  database.exec(schema);
  return database;
}

module.exports = { getDatabase, initializeDatabase };
