const { test, expect } = require('@playwright/test');
const { queryAll, queryOne, closeDb } = require('../helpers/db');

test.afterAll(() => closeDb());

test('DB-07: COUNT and GROUP BY sum up to total requests', () => {
  const groups = queryAll(
    'SELECT status, COUNT(*) AS total FROM approval_requests GROUP BY status'
  );
  const groupSum = groups.reduce((total, row) => total + Number(row.total), 0);
  const totalRow = queryOne('SELECT COUNT(*) AS total FROM approval_requests');
  expect(groupSum).toBe(Number(totalRow.total));
});
