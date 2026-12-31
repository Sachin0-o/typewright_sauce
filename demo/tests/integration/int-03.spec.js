const { test, expect } = require('@playwright/test');
const { queryOne, closeDb } = require('../helpers/db');

const BASE_URL = process.env.APP_URL || 'http://localhost:3000';

test.afterAll(() => closeDb());

test('INT-03: Duplicate reference_code is rejected by API', async ({ request }) => {
  const existing = queryOne('SELECT reference_code, created_by, manager_id FROM approval_requests LIMIT 1');

  const res = await request.post(`${BASE_URL}/api/requests`, {
    headers: { 'x-user-id': String(existing.created_by) },
    data: {
      reference_code: existing.reference_code,
      title: 'Duplicate test',
      amount: 50,
      manager_id: existing.manager_id,
    },
  });
  expect([400, 409]).toContain(res.status());
});
