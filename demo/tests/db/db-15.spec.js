const { test, expect } = require('@playwright/test');
const { queryOne, closeDb } = require('../helpers/db');

test.afterAll(() => closeDb());

test('DB-15: Audit log entries only point to real requests and actors', () => {
  const row = queryOne(
    `SELECT COUNT(*) AS cnt FROM approval_audit_logs l
     WHERE NOT EXISTS (SELECT 1 FROM approval_requests r WHERE r.id = l.request_id)
        OR NOT EXISTS (SELECT 1 FROM users u WHERE u.id = l.actor_id)`
  );
  expect(Number(row.cnt)).toBe(0);
});
