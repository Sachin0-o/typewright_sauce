const { test, expect } = require('@playwright/test');
const { queryAll, closeDb } = require('../helpers/db');

test.afterAll(() => closeDb());

test('DB-13: No request was self-approved in the database', () => {
  const rows = queryAll(
    `SELECT id FROM approval_requests
     WHERE approved_by_id IS NOT NULL AND approved_by_id = created_by`
  );
  expect(rows).toHaveLength(0);
});
