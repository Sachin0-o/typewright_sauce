const { test, expect } = require('@playwright/test');
const { queryOne, closeDb } = require('../helpers/db');

const BASE_URL = process.env.APP_URL || 'http://localhost:3000';

test.afterAll(() => closeDb());

test('INT-07: Unrelated manager cannot approve request (403)', async ({ request }) => {
  const reqRow = queryOne('SELECT id, manager_id FROM approval_requests WHERE status = ? LIMIT 1', ['PENDING']);
  test.skip(!reqRow, 'No PENDING request available');

  const otherMgr = queryOne(
    'SELECT id FROM users WHERE role = ? AND id != ? LIMIT 1',
    ['manager', reqRow.manager_id]
  );
  test.skip(!otherMgr, 'Need 2 managers in DB');

  const res = await request.post(`${BASE_URL}/api/requests/${reqRow.id}/approve`, {
    headers: { 'x-user-id': String(otherMgr.id) },
  });
  expect(res.status()).toBe(403);
});
