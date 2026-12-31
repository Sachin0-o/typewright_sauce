const { test, expect } = require('@playwright/test');
const { queryOne, closeDb } = require('../helpers/db');

test.afterAll(() => closeDb());

test('DB-10: Parameterized query safely handles missing ID', () => {
  const row = queryOne(
    'SELECT id FROM approval_requests WHERE reference_code = ?',
    ['DOES-NOT-EXIST-TEST']
  );
  expect(row).toBeUndefined();
});
