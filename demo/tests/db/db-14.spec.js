const { test, expect } = require('@playwright/test');
const { queryAll, closeDb } = require('../helpers/db');

test.afterAll(() => closeDb());

test('DB-14: Approved requests always have an approved_by_id', () => {
  const rows = queryAll(
    `SELECT id FROM approval_requests
     WHERE status = 'APPROVED' AND approved_by_id IS NULL`
  );
  expect(rows).toHaveLength(0);
});
