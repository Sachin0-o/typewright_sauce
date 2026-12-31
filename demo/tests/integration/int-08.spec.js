const { test, expect } = require('@playwright/test');
const { queryOne, closeDb } = require('../helpers/db');

const BASE_URL = process.env.APP_URL || 'http://localhost:3000';

test.afterAll(() => closeDb());

test('INT-08: Assigned manager approves a new PENDING request', async ({ request }) => {
  const emp = queryOne('SELECT id, manager_id FROM users WHERE role = ? LIMIT 1', ['employee']);
  const ref = `PW-APPROVE-${Date.now()}-${Math.floor(Math.random() * 1000)}`;

  const createRes = await request.post(`${BASE_URL}/api/requests`, {
    headers: { 'x-user-id': String(emp.id) },
    data: { reference_code: ref, title: 'Approve me', amount: 200, manager_id: emp.manager_id },
  });
  const created = await createRes.json();
  const id = created.id || queryOne('SELECT id FROM approval_requests WHERE reference_code = ?', [ref]).id;

  const approveRes = await request.post(`${BASE_URL}/api/requests/${id}/approve`, {
    headers: { 'x-user-id': String(emp.manager_id) },
  });
  expect(approveRes.ok()).toBeTruthy();

  const updated = queryOne('SELECT status, approved_by_id FROM approval_requests WHERE id = ?', [id]);
  expect(updated.status).toBe('APPROVED');
  expect(updated.approved_by_id).toBe(emp.manager_id);
});
