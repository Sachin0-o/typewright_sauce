const { test, expect } = require('@playwright/test');
const { queryOne, closeDb } = require('../helpers/db');

test.afterAll(() => closeDb());

test('DB-11: Every request has a valid creator user (no orphans)', () => {
  const row = queryOne(
    `SELECT COUNT(*) AS cnt FROM approval_requests r
     WHERE NOT EXISTS (SELECT 1 FROM users u WHERE u.id = r.created_by)`
  );
  expect(Number(row.cnt)).toBe(0);
});
