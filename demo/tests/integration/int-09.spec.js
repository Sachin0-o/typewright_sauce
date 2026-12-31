const { test, expect } = require('@playwright/test');
const { queryOne, closeDb } = require('../helpers/db');

const BASE_URL = process.env.APP_URL || 'http://localhost:3000';

test.afterAll(() => closeDb());

test('INT-09: Approving an already APPROVED request returns 409', async ({ request }) => {
  const row = queryOne('SELECT id, manager_id FROM approval_requests WHERE status = ? LIMIT 1', ['APPROVED']);
  test.skip(!row, 'No APPROVED request available');

  const res = await request.post(`${BASE_URL}/api/requests/${row.id}/approve`, {
    headers: { 'x-user-id': String(row.manager_id) },
  });
  expect(res.status()).toBe(409);
});
