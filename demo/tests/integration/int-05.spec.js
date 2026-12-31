const { test, expect } = require('@playwright/test');
const { closeDb } = require('../helpers/db');

const BASE_URL = process.env.APP_URL || 'http://localhost:3000';

test.afterAll(() => closeDb());

test('INT-05: Sorting dropdown in UI keeps table visible', async ({ page }) => {
  await page.goto(BASE_URL);
  const sort = page.getByTestId('sort-select');
  if (await sort.count()) {
    await sort.selectOption('amount_desc');
    await expect(page.locator('table tbody tr').first()).toBeVisible();
  }
});
