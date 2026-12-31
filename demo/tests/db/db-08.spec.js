const { test, expect } = require('@playwright/test');
const { queryAll, closeDb } = require('../helpers/db');

test.afterAll(() => closeDb());

test('DB-08: No duplicate emails exist in users table', () => {
  const dupes = queryAll(
    'SELECT email, COUNT(*) AS cnt FROM users GROUP BY email HAVING cnt > 1'
  );
  expect(dupes).toHaveLength(0);
});
