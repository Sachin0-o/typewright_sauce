const { test, expect } = require('@playwright/test');
const { queryOne, closeDb } = require('../helpers/db');

const BASE_URL = process.env.APP_URL || 'http://localhost:3000';

test.afterAll(() => closeDb());

test('INT-10: Two simultaneous approvals only succeed once', async ({ page, request }) => {
  const emp = queryOne('SELECT id, manager_id FROM users WHERE role = ? LIMIT 1', ['employee']);
  const ref = `PW-RACE-${Date.now()}-${Math.floor(Math.random() * 1000)}`;

  const createRes = await request.post(`${BASE_URL}/api/requests`, {
    headers: { 'x-user-id': String(emp.id) },
    data: { reference_code: ref, title: 'Race check', amount: 350, manager_id: emp.manager_id },
  });
  const created = await createRes.json();
  const id = created.id || queryOne('SELECT id FROM approval_requests WHERE reference_code = ?', [ref]).id;

  const [first, second] = await Promise.all([
    request.post(`${BASE_URL}/api/requests/${id}/approve`, {
      headers: { 'x-user-id': String(emp.manager_id) },
    }),
    request.post(`${BASE_URL}/api/requests/${id}/approve`, {
      headers: { 'x-user-id': String(emp.manager_id) },
    }),
  ]);

  const codes = [first.status(), second.status()].sort();
  expect(codes).toContain(200);
  expect(codes).toContain(409);

  await page.goto(BASE_URL);
  await expect(page.getByText(ref)).toBeVisible();
});
