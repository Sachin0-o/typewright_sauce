import {test, expect} from '@playwright/test'
import { LoginPage } from '../../pages/LoginPage'

test('Verify cart items persist after navigating between pages' , async ({ page}) =>{

    const loginPage = new LoginPage(page);
    await loginPage.login();

    await expect(page).toHaveURL(/inventory.html/);
    await expect(page.locator('[data-test="title"]')).toHaveText('Products');

    await page.locator('[data-test="add-to-cart-sauce-labs-bike-light"]').click();

    await expect(page.locator('[data-test="shopping-cart-link"]')).toHaveCount(1);

    await page.locator('[data-test="shopping-cart-link"]').click();

    await page.locator('#checkout').click();

    await page.locator('[data-test="cancel"]').click();

    await expect(page).toHaveURL(/cart.html/);

    await expect(page.locator('[data-test="shopping-cart-link"]')).toHaveCount(1);



})