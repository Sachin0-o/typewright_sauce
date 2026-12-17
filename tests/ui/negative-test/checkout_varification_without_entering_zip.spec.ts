import { test, expect } from '@playwright/test';
import { LoginPage } from '../../../pages/LoginPage';

test('checkout requires a postal code when it is empty', async ({ page }) => {
  const loginPage = new LoginPage(page);
  await loginPage.login();
  await expect(page.locator('[data-test="title"]')).toHaveText('Products');
  await page.locator('[data-test="add-to-cart-sauce-labs-backpack"]').click();
  await page.locator('[data-test="add-to-cart-sauce-labs-bike-light"]').click();

  await page.locator('[data-test="shopping-cart-badge"]').click();
  await page.locator('[data-test="checkout"]').click();
  await page.locator('[data-test="continue"]').click();

  await page.locator('[data-test="firstName"]').fill('Sachin');
  await page.locator('[data-test="lastName"]').fill('Ghimire');
  await page.locator('[data-test="postalCode"]').fill('');
  await page.locator('[data-test="continue"]').click();

  await expect(page.locator('[data-test="error"]')).toHaveText('Error: Postal Code is required');
});



