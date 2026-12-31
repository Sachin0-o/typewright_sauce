const { test, expect } = require('@playwright/test');
const { queryAll, closeDb } = require('../helpers/db');

test.afterAll(() => closeDb());

test('DB-05: Employee to manager JOIN links different users', () => {
  const rows = queryAll(
    `SELECT e.id AS emp_id, e.name AS emp_name, m.id AS mgr_id, m.name AS mgr_name
     FROM users e
     LEFT JOIN users m ON m.id = e.manager_id
     WHERE e.role = ?`,
    ['employee']
  );
  expect(rows.length).toBeGreaterThan(0);
  for (const row of rows) {
    expect(row.emp_id).not.toBe(row.mgr_id);
  }
});
