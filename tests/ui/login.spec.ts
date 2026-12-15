import { test, expect } from '@playwright/test';
import { LoginPage } from '../../pages/LoginPage';

test('user can Login sucessfully', async ({ page }) => {
  const loginPage = new LoginPage(page);
  await loginPage.login();

  // 2. Verify that the user is logged in successfully
  const inventoryPageTitle = await page.locator('.title').textContent();
  expect(inventoryPageTitle).toBe('Products');
});

