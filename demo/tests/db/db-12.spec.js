const { test, expect } = require('@playwright/test');
const { queryOne, closeDb } = require('../helpers/db');

test.afterAll(() => closeDb());

test('DB-12: Every request has a valid manager user (no orphans)', () => {
  const row = queryOne(
    `SELECT COUNT(*) AS cnt FROM approval_requests r
     WHERE NOT EXISTS (SELECT 1 FROM users u WHERE u.id = r.manager_id)`
  );
  expect(Number(row.cnt)).toBe(0);
});
