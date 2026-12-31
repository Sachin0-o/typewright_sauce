const { test, expect } = require('@playwright/test');
const { queryAll, closeDb } = require('../helpers/db');

const BASE_URL = process.env.APP_URL || 'http://localhost:3000';

test.afterAll(() => closeDb());

test('DB-03: API list order matches SQL WHERE + ORDER BY', async ({ request }) => {
  const res = await request.get(`${BASE_URL}/api/requests?status=PENDING&orderBy=amount&dir=desc`);
  expect(res.ok()).toBeTruthy();
  const apiRows = await res.json();

  const dbRows = queryAll(
    'SELECT reference_code FROM approval_requests WHERE status = ? ORDER BY amount DESC, id ASC',
    ['PENDING']
  );

  if (apiRows.length > 0) {
    expect(dbRows.map((r) => r.reference_code)).toEqual(apiRows.map((r) => r.reference_code));
  }
});
