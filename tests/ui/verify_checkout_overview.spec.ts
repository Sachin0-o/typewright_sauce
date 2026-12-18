import {test, expect} from '@playwright/test'
import { LoginPage } from '../../pages/LoginPage'

test('verifycheckout overview for the details of the products', async ({page}) =>{

    const loginPage = new LoginPage(page);
    await loginPage.login();

    await expect(page.locator('[data-test="title"]')).toHaveText('Products');

    await page.locator('[data-test="product-sort-container"]').click();
    
    await page.locator('[data-test="add-to-cart-sauce-labs-backpack"]').click();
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

    await expect(page.locator('[data-test="inventory-item-name"]'))
        .toHaveText(['Sauce Labs Backpack','Sauce Labs Bike Light']);

    await expect(page.locator('[data-test="item-quantity"]'))
        .toHaveCount(2);

    await expect(page.locator('[data-test="inventory-item-price"]'))
        .toHaveText(['$29.99','$9.99']);


})