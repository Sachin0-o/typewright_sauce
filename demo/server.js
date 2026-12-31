const path = require('node:path');
const fs = require('node:fs');
const express = require('express');
const Database = require('better-sqlite3');

const app = express();
const PORT = Number(process.env.PORT || 3000);
const dbPath = path.join(__dirname, 'data', 'app.db');
fs.mkdirSync(path.dirname(dbPath), { recursive: true });
const db = new Database(dbPath);
db.pragma('foreign_keys = ON');

app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

function currentUser(req, res, next) {
  const rawId = req.get('x-user-id');
  if (!rawId || !/^\d+$/.test(rawId)) {
    return res.status(401).json({ error: 'Select a user before continuing.' });
  }
  const user = db.prepare('SELECT id, name, email, role, manager_id FROM users WHERE id = ?').get(Number(rawId));
  if (!user) return res.status(401).json({ error: 'Unknown user. Select a valid user.' });
  req.currentUser = user;
  next();
}

app.get('/api/health', (_req, res) => res.json({ ok: true }));
app.get('/api/users', (_req, res) => {
  const users = db.prepare('SELECT id, name, email, role, manager_id FROM users ORDER BY id').all();
  res.json(users);
});

app.get('/api/requests', currentUser, (req, res) => {
  const allowedOrder = new Set(['created_at', 'amount']);
  const allowedDir = new Set(['asc', 'desc']);
  const orderBy = allowedOrder.has(req.query.orderBy) ? req.query.orderBy : 'created_at';
  const dir = allowedDir.has(String(req.query.dir || '').toLowerCase()) ? String(req.query.dir).toUpperCase() : 'DESC';
  const status = req.query.status;
  if (status && !['PENDING', 'APPROVED', 'REJECTED'].includes(status)) {
    return res.status(400).json({ error: 'status must be PENDING, APPROVED, or REJECTED.' });
  }
  const sql = `SELECT r.*, creator.name AS creator_name, manager.name AS manager_name,
      approver.name AS approved_by_name
    FROM approval_requests r
    JOIN users creator ON creator.id = r.created_by
    JOIN users manager ON manager.id = r.manager_id
    LEFT JOIN users approver ON approver.id = r.approved_by_id
    ${status ? 'WHERE r.status = @status' : ''}
    ORDER BY r.${orderBy} ${dir}, r.id ${dir}`;
  const rows = status ? db.prepare(sql).all({ status }) : db.prepare(sql).all();
  res.json(rows);
});

app.get('/api/requests/:id', currentUser, (req, res) => {
  const request = db.prepare(`SELECT r.*, creator.name AS creator_name, manager.name AS manager_name,
      approver.name AS approved_by_name
    FROM approval_requests r
    JOIN users creator ON creator.id = r.created_by
    JOIN users manager ON manager.id = r.manager_id
    LEFT JOIN users approver ON approver.id = r.approved_by_id
    WHERE r.id = ?`).get(Number(req.params.id));
  if (!request) return res.status(404).json({ error: 'Approval request not found.' });
  res.json(request);
});

app.post('/api/requests', currentUser, (req, res) => {
  const user = req.currentUser;
  if (user.role !== 'employee') return res.status(403).json({ error: 'Only employees can submit approval requests.' });
  const referenceCode = String(req.body.reference_code || '').trim();
  const title = String(req.body.title || '').trim();
  const amount = Number(req.body.amount);
  if (!referenceCode || !title || !Number.isFinite(amount)) {
    return res.status(400).json({ error: 'reference_code, title, and a valid amount are required.' });
  }
  if (amount <= 0) return res.status(400).json({ error: 'amount must be greater than zero.' });
  if (db.prepare('SELECT 1 FROM approval_requests WHERE reference_code = ?').get(referenceCode)) {
    return res.status(409).json({ error: 'reference_code already exists.' });
  }
  if (!user.manager_id) return res.status(400).json({ error: 'Your account has no assigned manager.' });
  const now = new Date().toISOString();
  try {
    const result = db.prepare(`INSERT INTO approval_requests
      (reference_code, title, amount, status, created_by, manager_id, approved_by_id, created_at, updated_at)
      VALUES (?, ?, ?, 'PENDING', ?, ?, NULL, ?, ?)`).run(referenceCode, title, amount, user.id, user.manager_id, now, now);
    db.prepare(`INSERT INTO approval_audit_logs (request_id, actor_id, action, created_at)
      VALUES (?, ?, 'SUBMITTED', ?)`).run(result.lastInsertRowid, user.id, now);
    res.status(201).json(db.prepare('SELECT * FROM approval_requests WHERE id = ?').get(result.lastInsertRowid));
  } catch (error) {
    if (String(error.code).includes('CONSTRAINT_UNIQUE')) return res.status(409).json({ error: 'reference_code already exists.' });
    throw error;
  }
});

function processDecision(action) {
  return (req, res) => {
    const user = req.currentUser;
    if (user.role !== 'manager') return res.status(403).json({ error: 'Only managers can process approval requests.' });
    const id = Number(req.params.id);
    try {
      const result = db.transaction(() => {
        const request = db.prepare('SELECT * FROM approval_requests WHERE id = ?').get(id);
        if (!request) return { status: 404, body: { error: 'Approval request not found.' } };
        if (request.created_by === user.id) return { status: 403, body: { error: 'Self-approval is not allowed.' } };
        if (request.manager_id !== user.id) return { status: 403, body: { error: 'You are not the assigned manager for this request.' } };
        if (request.status !== 'PENDING') return { status: 409, body: { error: 'This request has already been processed.' } };

        const now = new Date().toISOString();
        const update = db.prepare(`UPDATE approval_requests
          SET status = ?, approved_by_id = ?, updated_at = ?
          WHERE id = ? AND status = 'PENDING'`).run(action, user.id, now, id);
        if (update.changes !== 1) return { status: 409, body: { error: 'This request has already been processed.' } };
        db.prepare(`INSERT INTO approval_audit_logs (request_id, actor_id, action, created_at)
          VALUES (?, ?, ?, ?)`).run(id, user.id, action, now);
        return { status: 200, body: db.prepare('SELECT * FROM approval_requests WHERE id = ?').get(id) };
      })();
      return res.status(result.status).json(result.body);
    } catch (error) {
      console.error('Decision failed:', error);
      return res.status(500).json({ error: 'Unable to process this request.' });
    }
  };
}

app.post('/api/requests/:id/approve', currentUser, processDecision('APPROVED'));
app.post('/api/requests/:id/reject', currentUser, processDecision('REJECTED'));

app.use((err, _req, res, _next) => {
  console.error(err);
  res.status(500).json({ error: 'Unexpected server error.' });
});

const server = app.listen(PORT, () => console.log(`Approval demo running at http://localhost:${PORT}`));
function shutdown() {
  server.close(() => {
    db.close();
    process.exit(0);
  });
}
process.on('SIGINT', shutdown);
process.on('SIGTERM', shutdown);
