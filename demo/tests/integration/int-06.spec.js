const { test, expect } = require('@playwright/test');
const { queryOne, closeDb } = require('../helpers/db');

const BASE_URL = process.env.APP_URL || 'http://localhost:3000';

test.afterAll(() => closeDb());

test('INT-06: Employee cannot approve their own request (403)', async ({ request }) => {
  const reqRow = queryOne('SELECT id, created_by FROM approval_requests WHERE status = ? LIMIT 1', ['PENDING']);
  test.skip(!reqRow, 'No PENDING request available');

  const res = await request.post(`${BASE_URL}/api/requests/${reqRow.id}/approve`, {
    headers: { 'x-user-id': String(reqRow.created_by) },
  });
  expect(res.status()).toBe(403);
});
