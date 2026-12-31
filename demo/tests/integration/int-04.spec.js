const { test, expect } = require('@playwright/test');
const { closeDb } = require('../helpers/db');

const BASE_URL = process.env.APP_URL || 'http://localhost:3000';

test.afterAll(() => closeDb());

test('INT-04: Filtering by PENDING in UI hides APPROVED rows', async ({ page }) => {
  await page.goto(BASE_URL);
  const filter = page.getByTestId('status-filter');
  if (await filter.count()) {
    await filter.selectOption('PENDING');
    const rowTexts = await page.locator('table tbody tr').allInnerTexts();
    for (const text of rowTexts) {
      expect(text).not.toContain('APPROVED');
    }
  }
});
