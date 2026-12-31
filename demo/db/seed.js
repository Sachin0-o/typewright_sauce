const fs = require('node:fs');
const path = require('node:path');
const Database = require('better-sqlite3');

const dataDir = path.join(__dirname, '..', 'data');
fs.mkdirSync(dataDir, { recursive: true });
const dbPath = path.join(dataDir, 'app.db');
const db = new Database(dbPath);
db.pragma('foreign_keys = ON');

db.exec(`
  CREATE TABLE IF NOT EXISTS users (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    email TEXT NOT NULL UNIQUE,
    role TEXT NOT NULL CHECK (role IN ('employee', 'manager', 'admin')),
    manager_id INTEGER REFERENCES users(id)
  );

  CREATE TABLE IF NOT EXISTS approval_requests (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    reference_code TEXT NOT NULL UNIQUE,
    title TEXT NOT NULL,
    amount REAL NOT NULL CHECK (amount > 0),
    status TEXT NOT NULL DEFAULT 'PENDING' CHECK (status IN ('PENDING', 'APPROVED', 'REJECTED')),
    created_by INTEGER NOT NULL REFERENCES users(id),
    manager_id INTEGER NOT NULL REFERENCES users(id),
    approved_by_id INTEGER REFERENCES users(id),
    created_at TEXT NOT NULL,
    updated_at TEXT NOT NULL
  );

  CREATE TABLE IF NOT EXISTS approval_audit_logs (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    request_id INTEGER NOT NULL REFERENCES approval_requests(id),
    actor_id INTEGER NOT NULL REFERENCES users(id),
    action TEXT NOT NULL,
    created_at TEXT NOT NULL
  );

  CREATE INDEX IF NOT EXISTS idx_requests_status ON approval_requests(status);
  CREATE INDEX IF NOT EXISTS idx_requests_created_at ON approval_requests(created_at);
  CREATE INDEX IF NOT EXISTS idx_audit_request_id ON approval_audit_logs(request_id);
`);

const seed = db.transaction(() => {
  
const users = [
  { id: 3, name: 'Manager 1', email: 'manager1@example.test', role: 'manager', manager_id: null },
  { id: 4, name: 'Manager 2', email: 'manager2@example.test', role: 'manager', manager_id: null },
  { id: 5, name: 'Admin', email: 'admin@example.test', role: 'admin', manager_id: null },
  { id: 1, name: 'Employee 1', email: 'employee1@example.test', role: 'employee', manager_id: 3 },
  { id: 2, name: 'Employee 2', email: 'employee2@example.test', role: 'employee', manager_id: 4 }
];

const insertUser = db.prepare(`
  INSERT INTO users (id, name, email, role, manager_id)
  VALUES (@id, @name, @email, @role, @manager_id)
  ON CONFLICT(id) DO UPDATE SET
    name = excluded.name,
    email = excluded.email,
    role = excluded.role,
    manager_id = excluded.manager_id
`);

users.forEach(user => insertUser.run(user));


  const now = Date.now();
  const samples = [
    ['APR-1001', 'Laptop replacement', 1250, 'PENDING', 1, 3, null, 1],
    ['APR-1002', 'Client visit travel', 340, 'PENDING', 2, 4, null, 2],
    ['APR-1003', 'Team software licenses', 890, 'APPROVED', 1, 3, 3, 8],
    ['APR-1004', 'Office supplies', 145, 'REJECTED', 2, 4, 4, 14],
    ['APR-1005', 'Training course', 600, 'PENDING', 1, 3, null, 20],
    ['APR-1006', 'Conference registration', 420, 'APPROVED', 2, 4, 4, 27],
    ['APR-1007', 'Monitor purchase', 275, 'REJECTED', 1, 3, 3, 35]
  ];
  const insertRequest = db.prepare(`INSERT INTO approval_requests
    (reference_code, title, amount, status, created_by, manager_id, approved_by_id, created_at, updated_at)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
    ON CONFLICT(reference_code) DO NOTHING`);
  const insertAudit = db.prepare(`INSERT INTO approval_audit_logs (request_id, actor_id, action, created_at)
    SELECT id, ?, ?, ? FROM approval_requests WHERE reference_code = ?
    AND NOT EXISTS (SELECT 1 FROM approval_audit_logs a WHERE a.request_id = approval_requests.id AND a.action = ?)`);
  for (const [ref, title, amount, status, creator, manager, approver, daysAgo] of samples) {
    const created = new Date(now - daysAgo * 86400000).toISOString();
    insertRequest.run(ref, title, amount, status, creator, manager, approver, created, created);
    if (status !== 'PENDING') insertAudit.run(approver, status, created, ref, status);
  }
});

try {
  seed();
  console.log(`Seed complete: ${dbPath}`);
} finally {
  db.close();
}
