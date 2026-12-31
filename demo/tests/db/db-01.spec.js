const { test, expect } = require('@playwright/test');
const { queryAll, closeDb } = require('../helpers/db');

test.afterAll(() => closeDb());

test('DB-01: SELECT and WHERE return PENDING requests', () => {
  const rows = queryAll(
    'SELECT id, reference_code, status FROM approval_requests WHERE status = ?',
    ['PENDING']
  );
  expect(rows.length).toBeGreaterThan(0);
  for (const row of rows) {
    expect(row.status).toBe('PENDING');
  }
});
