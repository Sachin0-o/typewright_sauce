const { test, expect } = require('@playwright/test');
const { queryOne, closeDb } = require('../helpers/db');

const BASE_URL = process.env.APP_URL || 'http://localhost:3000';

test.afterAll(() => closeDb());

test('INT-01: Home page table shows the same row count as the DB', async ({ page }) => {
  await page.goto(BASE_URL);
  const dbTotal = Number(queryOne('SELECT COUNT(*) AS cnt FROM approval_requests').cnt);
  await expect(page.locator('table tbody tr')).toHaveCount(dbTotal);
});
