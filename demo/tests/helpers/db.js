const path = require('node:path');
const Database = require('better-sqlite3');

const dbPath = path.join(__dirname, '..', '..', 'data', 'app.db');
let db;

function getDb() {
  if (!db || !db.open) {
    db = new Database(dbPath, { readonly: true, fileMustExist: true });
  }
  return db;
}

function queryAll(sql, params = []) {
  if (!Array.isArray(params)) throw new TypeError('params must be an array');
  return getDb().prepare(sql).all(...params);
}

function queryOne(sql, params = []) {
  if (!Array.isArray(params)) throw new TypeError('params must be an array');
  return getDb().prepare(sql).get(...params);
}

function closeDb() {
  if (db && db.open) db.close();
  db = null;
}

module.exports = { queryAll, queryOne, closeDb };