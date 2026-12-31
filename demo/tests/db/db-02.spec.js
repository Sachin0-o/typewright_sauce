const { test, expect } = require('@playwright/test');
const { queryAll, closeDb } = require('../helpers/db');

test.afterAll(() => closeDb());

test('DB-02: ORDER BY sorts amounts from highest to lowest', () => {
  const rows = queryAll(
    'SELECT reference_code, amount FROM approval_requests ORDER BY amount DESC'
  );
  const amounts = rows.map((r) => Number(r.amount));
  const sorted = [...amounts].sort((a, b) => b - a);
  expect(amounts).toEqual(sorted);
});
