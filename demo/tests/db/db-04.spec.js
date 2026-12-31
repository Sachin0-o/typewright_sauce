const { test, expect } = require('@playwright/test');
const { queryAll, closeDb } = require('../helpers/db');

test.afterAll(() => closeDb());

test('DB-04: Column data types and dates are valid', () => {
  const rows = queryAll('SELECT reference_code, amount, created_at FROM approval_requests');
  for (const row of rows) {
    expect(typeof row.reference_code).toBe('string');
    expect(typeof row.amount).toBe('number');
    expect(Number.isNaN(Date.parse(row.created_at))).toBeFalsy();
  }
});
