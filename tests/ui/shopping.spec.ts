import { test, expect } from '@playwright/test';

test('user can log in, add items, sort by price, and open cart', async ({ page }) => {
  // 1. Go to the website
  await page.goto('https://www.saucedemo.com/');

  // 2. Locate login fields and log in
  await page.locator('[data-test="username"]').fill('standard_user');
  await page.locator('[data-test="password"]').fill('secret_sauce');
  await page.locator('[data-test="login-button"]').click();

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