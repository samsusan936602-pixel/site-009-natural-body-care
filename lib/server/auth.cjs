const { DatabaseSync } = require('node:sqlite');
const { randomBytes, scrypt, timingSafeEqual, createHash } = require('node:crypto');
const { promisify } = require('node:util');
const { mkdirSync } = require('node:fs');
const path = require('node:path');
const derive = promisify(scrypt);
const directory = process.env.SITE_DATA_DIR || path.join(process.cwd(), '.data');
mkdirSync(directory, { recursive: true, mode: 0o700 });
const db = new DatabaseSync(path.join(directory, 'customers.sqlite'));
db.exec(`PRAGMA journal_mode=WAL; PRAGMA foreign_keys=ON; PRAGMA busy_timeout=5000;
CREATE TABLE IF NOT EXISTS users (id INTEGER PRIMARY KEY, email TEXT UNIQUE NOT NULL, name TEXT NOT NULL, salt TEXT NOT NULL, hash TEXT NOT NULL, created_at INTEGER NOT NULL);
CREATE TABLE IF NOT EXISTS sessions (token_hash TEXT PRIMARY KEY, user_id INTEGER NOT NULL REFERENCES users(id), expires_at INTEGER NOT NULL);
CREATE TABLE IF NOT EXISTS attempts (key TEXT PRIMARY KEY, count INTEGER NOT NULL, expires_at INTEGER NOT NULL);`);
const digest = (s) => createHash('sha256').update(s).digest('hex');
function allowAttempt(key) {
  const now = Date.now();
  db.prepare('DELETE FROM attempts WHERE expires_at < ?').run(now);
  const row = db.prepare('INSERT INTO attempts(key,count,expires_at) VALUES (?,1,?) ON CONFLICT(key) DO UPDATE SET count=count+1 RETURNING count').get(digest(key), now + 15 * 60 * 1000);
  return row.count <= 15;
}
async function register(email, password, name = '') {
  email = email.trim().toLowerCase();
  const salt = randomBytes(32).toString('hex');
  const hash = (await derive(password, salt, 64, { N: 32768, maxmem: 64 * 1024 * 1024 })).toString('hex');
  const result = db.prepare('INSERT INTO users(email,name,salt,hash,created_at) VALUES (?,?,?,?,?)').run(email, name.trim(), salt, hash, Date.now());
  return { id: Number(result.lastInsertRowid), email, name: name.trim() };
}
async function login(email, password) {
  const user = db.prepare('SELECT * FROM users WHERE email=?').get(email.trim().toLowerCase());
  const calculated = await derive(password, user?.salt || '0'.repeat(64), 64, { N: 32768, maxmem: 64 * 1024 * 1024 });
  if (!user || !timingSafeEqual(calculated, Buffer.from(user.hash, 'hex'))) return null;
  return { id: user.id, email: user.email, name: user.name };
}
function createSession(userId, duration = 7 * 86400 * 1000) {
  const token = randomBytes(32).toString('hex');
  db.prepare('DELETE FROM sessions WHERE expires_at < ?').run(Date.now());
  db.prepare('INSERT INTO sessions(token_hash,user_id,expires_at) VALUES (?,?,?)').run(digest(token), userId, Date.now() + duration);
  return token;
}
function getSession(token) {
  if (!token || !/^[a-f0-9]{64}$/.test(token)) return null;
  return db.prepare('SELECT users.id,users.email,users.name FROM sessions JOIN users ON users.id=sessions.user_id WHERE token_hash=? AND expires_at>?').get(digest(token), Date.now()) || null;
}
function revokeSession(token) { if (token) db.prepare('DELETE FROM sessions WHERE token_hash=?').run(digest(token)); }
module.exports = { db, register, login, createSession, getSession, revokeSession, allowAttempt };
