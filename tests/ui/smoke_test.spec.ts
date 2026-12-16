import {test, expect} from '@playwright/test'
import { LoginPage } from '../../pages/LoginPage'

test('Smoke test of Sauce Lab', async ({page}) =>{

    const loginPage = new LoginPage(page);
    await loginPage.login();

    await expect(page).toHaveURL(/inventory.html/);
    await expect(page.locator('[data-test="title"]')).toHaveText('Products');

    await page.locator('[data-test="product-sort-container"]').click();
    
    await page.locator('[data-test="product-sort-container"]').selectOption('lohi');

    await page.locator('[data-test="add-to-cart-sauce-labs-bike-light"]').click();

    await page.locator('[data-test="shopping-cart-link"]').click();

    await expect(page).toHaveURL(/cart.html/);

    await page.locator('#checkout').click();

    await expect(page).toHaveURL(/checkout-step-one.html/);

    await page.locator('#first-name').fill('Sachin');

    await page.locator('#last-name').fill('Ghimire');

    await page.locator('#postal-code').fill('1528');

    await page.locator('[data-test="continue"]').click();

    await expect(page).toHaveURL(/checkout-step-two.html/);

    await page.locator('#finish').click();

    await expect(page).toHaveURL(/checkout-complete.html/);

    await page.locator('#generate-pdf-order').click();

    await page.locator('#back-to-products').click();

    await expect(page).toHaveURL(/inventory.html/);

    await page.getByRole('button', { name: 'Open Menu' }).click();

    await page.locator('[data-test="logout-sidebar-link"]').click();

    await expect(page).toHaveURL('/');
})