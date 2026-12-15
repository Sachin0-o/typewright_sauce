import { test, expect } from '@playwright/test';

test('user can Login sucessfully', async ({ page }) => {
  // 1. Go to the website
  await page.goto('https://www.saucedemo.com/');

  await page.locator('[data-test="username"]').fill('standard_user');
  await page.locator('[data-test="password"]').fill('secret_sauce');
  await page.locator('[data-test="login-button"]').click();

  // 2. Verify that the user is logged in successfully
  const inventoryPageTitle = await page.locator('.title').textContent();
  expect(inventoryPageTitle).toBe('Products');
});

