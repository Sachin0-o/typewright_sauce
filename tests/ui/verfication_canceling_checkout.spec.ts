import {test, expect} from '@playwright/test'
import { LoginPage } from '../../pages/LoginPage'

test('navigating from the checkout to inventory' , async ({ page }) =>{

    const loginPage = new LoginPage(page);
    await loginPage.login();
    
    await page.locator('[data-test="add-to-cart-sauce-labs-backpack"]').click();
    await page.locator('[data-test="shopping-cart-link"]').click();

    await page.locator('[data-test="shopping-cart-badge"]').click();
    await page.locator('[data-test="checkout"]').click();
    await page.locator('[data-test="continue"]').click();

    await page.locator('[data-test="firstName"]').fill('Sachin');
    await page.locator('[data-test="lastName"]').fill('Ghimire');
    await page.locator('[data-test="postalCode"]').fill('45861');
    await page.locator('[data-test="continue"]').click();

    await page.locator('[data-test="cancel"]').click();
    await expect(page).toHaveURL(/.*inventory\.html/);




})