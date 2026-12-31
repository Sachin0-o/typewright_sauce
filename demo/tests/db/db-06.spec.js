const { test, expect } = require('@playwright/test');
const { queryAll, closeDb } = require('../helpers/db');

test.afterAll(() => closeDb());

test('DB-06: Request JOIN resolves creator, manager, and approver names', () => {
  const rows = queryAll(
    `SELECT r.reference_code, c.name AS creator, m.name AS manager, a.name AS approver
     FROM approval_requests r
     JOIN users c ON c.id = r.created_by
     JOIN users m ON m.id = r.manager_id
     LEFT JOIN users a ON a.id = r.approved_by_id`
  );
  expect(rows.length).toBeGreaterThan(0);
});
