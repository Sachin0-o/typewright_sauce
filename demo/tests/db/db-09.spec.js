const { test, expect } = require('@playwright/test');
const { queryAll, closeDb } = require('../helpers/db');

test.afterAll(() => closeDb());

test('DB-09: No duplicate reference_code values exist in DB', () => {
  const dupes = queryAll(
    'SELECT reference_code, COUNT(*) AS cnt FROM approval_requests GROUP BY reference_code HAVING cnt > 1'
  );
  expect(dupes).toHaveLength(0);
});
