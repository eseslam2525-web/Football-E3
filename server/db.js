const Database = require("better-sqlite3");
const { randomBytes, scryptSync, timingSafeEqual } = require("node:crypto");
const fs = require("node:fs");
const path = require("node:path");

const dbPath = path.resolve(process.env.DB_PATH || "./data/football.sqlite3");
fs.mkdirSync(path.dirname(dbPath), { recursive: true });
const db = new Database(dbPath);
db.pragma("journal_mode = WAL");
db.pragma("foreign_keys = ON");
db.exec(`
  CREATE TABLE IF NOT EXISTS users (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    email TEXT NOT NULL UNIQUE COLLATE NOCASE,
    display_name TEXT NOT NULL,
    team_name TEXT NOT NULL,
    password_salt TEXT NOT NULL,
    password_hash TEXT NOT NULL,
    role TEXT NOT NULL DEFAULT 'player' CHECK (role IN ('player', 'admin')),
    disabled INTEGER NOT NULL DEFAULT 0 CHECK (disabled IN (0, 1)),
    coins INTEGER NOT NULL DEFAULT 500 CHECK (coins >= 0),
    balance_version INTEGER NOT NULL DEFAULT 0 CHECK (balance_version >= 0),
    state_json TEXT NOT NULL DEFAULT '{}',
    created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
  );
  CREATE TABLE IF NOT EXISTS sessions (
    token_hash TEXT PRIMARY KEY,
    user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    expires_at INTEGER NOT NULL,
    created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
  );
  CREATE INDEX IF NOT EXISTS sessions_expiry_idx ON sessions(expires_at);
  CREATE TABLE IF NOT EXISTS admin_audit (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    actor_id INTEGER NOT NULL REFERENCES users(id),
    target_id INTEGER NOT NULL REFERENCES users(id),
    action TEXT NOT NULL,
    delta INTEGER,
    reason TEXT NOT NULL DEFAULT '',
    created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
  );
  CREATE INDEX IF NOT EXISTS audit_created_idx ON admin_audit(created_at DESC);
`);
if (
  !db
    .pragma("table_info(users)")
    .some((column) => column.name === "balance_version")
) {
  db.exec(
    "ALTER TABLE users ADD COLUMN balance_version INTEGER NOT NULL DEFAULT 0 CHECK (balance_version >= 0)",
  );
}

const hashPassword = (password, salt = randomBytes(16)) => ({
  salt: salt.toString("hex"),
  hash: scryptSync(password, salt, 64, {
    N: 32768,
    r: 8,
    p: 1,
    maxmem: 64 * 1024 * 1024,
  }).toString("hex"),
});

const verifyPassword = (password, saltHex, hashHex) => {
  try {
    const salt = Buffer.from(saltHex, "hex");
    const expected = Buffer.from(hashHex, "hex");
    if (salt.length !== 16 || expected.length !== 64) return false;
    const actual = scryptSync(password, salt, expected.length, {
      N: 32768,
      r: 8,
      p: 1,
      maxmem: 64 * 1024 * 1024,
    });
    return timingSafeEqual(actual, expected);
  } catch {
    return false;
  }
};

function ensureFirstAdmin() {
  const existingAdmins = db
    .prepare("SELECT COUNT(*) AS count FROM users WHERE role = 'admin'")
    .get().count;
  const email = String(process.env.ADMIN_EMAIL || "")
    .trim()
    .toLowerCase();
  const password = String(process.env.ADMIN_PASSWORD || "");
  if (!email || !password) {
    if (existingAdmins > 0) return;
    throw new Error(
      "Set ADMIN_EMAIL and ADMIN_PASSWORD to create the first admin account.",
    );
  }
  if (
    !/^\S+@\S+\.\S+$/.test(email) ||
    password.length < 14 ||
    password.length > 128 ||
    /replace-with|change-me|password/i.test(password)
  ) {
    throw new Error(
      "ADMIN_EMAIL must be valid and the initial ADMIN_PASSWORD must be 14–128 characters.",
    );
  }
  const existing = db
    .prepare("SELECT id, role FROM users WHERE email = ?")
    .get(email);
  if (existing) {
    if (existing.role !== "admin") {
      throw new Error(
        "ADMIN_EMAIL belongs to a player account; choose a separate admin email.",
      );
    }
    return;
  }
  const credentials = hashPassword(password);
  db.prepare(
    `
    INSERT INTO users (email, display_name, team_name, password_salt, password_hash, role, coins, state_json)
    VALUES (?, 'مدير اللعبة', 'الإدارة', ?, ?, 'admin', 0, '{}')
  `,
  ).run(email, credentials.salt, credentials.hash);
  console.log(`Bootstrapped first admin account: ${email}`);
}

module.exports = { db, hashPassword, verifyPassword, ensureFirstAdmin };
