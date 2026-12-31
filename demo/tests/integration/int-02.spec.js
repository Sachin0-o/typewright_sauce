const { test, expect } = require('@playwright/test');
const { queryOne, closeDb } = require('../helpers/db');

const BASE_URL = process.env.APP_URL || 'http://localhost:3000';

test.afterAll(() => closeDb());

test('INT-02: Employee creates a request via API and it appears in DB', async ({ request }) => {
  const emp = queryOne('SELECT id, manager_id FROM users WHERE role = ? LIMIT 1', ['employee']);
  const ref = `PW-CREATE-${Date.now()}-${Math.floor(Math.random() * 1000)}`;

  const res = await request.post(`${BASE_URL}/api/requests`, {
    headers: { 'x-user-id': String(emp.id) },
    data: {
      reference_code: ref,
      title: 'Beginner create test',
      amount: 120,
      manager_id: emp.manager_id,
    },
  });
  expect([200, 201]).toContain(res.status());

  const saved = queryOne('SELECT status FROM approval_requests WHERE reference_code = ?', [ref]);
  expect(saved.status).toBe('PENDING');
});
