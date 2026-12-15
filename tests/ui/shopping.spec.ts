import { test, expect } from '@playwright/test';
import { LoginPage } from '../../pages/LoginPage';

test('user can log in, add items, sort by price, and open cart', async ({ page }) => {
  const loginPage = new LoginPage(page);
  await loginPage.login();

  // 3. Verify we landed on the inventory page
  await expect(page).toHaveURL(/.*inventory\.html/);
  await expect(page.locator('[data-test="title"]')).toHaveText('Products');

  // 4. Add items to cart and check the badge count
  await page.locator('[data-test="add-to-cart-sauce-labs-backpack"]').click();
  await page.locator('[data-test="add-to-cart-sauce-labs-bike-light"]').click();
  await expect(page.locator('[data-test="shopping-cart-badge"]')).toHaveText('2');

  // 5. Sort products from low to high price and verify first item
  await page.locator('[data-test="product-sort-container"]').selectOption('lohi');
  await expect(page.locator('[data-test="inventory-item-price"]').first()).toHaveText('$7.99');

  // 6. Open cart and verify item is there
  await page.locator('[data-test="shopping-cart-link"]').click();
  await expect(page).toHaveURL(/.*cart\.html/);
  await expect(page.locator('[data-test="inventory-item-name"]')).toContainText([
    'Sauce Labs Backpack',
  ]);
});