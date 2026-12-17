import {test, expect} from '@playwright/test'
import { LoginPage } from '../../pages/LoginPage'

test('Verify order confirmation message', async ({page}) =>{

    const loginPage = new LoginPage(page);
    await loginPage.login();

    await expect(page.locator('[data-test="title"]')).toHaveText('Products');

    await page.locator('#add-to-cart-sauce-labs-backpack').click();

    await page.locator('#add-to-cart-sauce-labs-bike-light').click();

    await page.locator('[data-test="shopping-cart-badge"]').click();
 
    await expect(page).toHaveURL(/cart.html/);

    await page.locator('#checkout').click();

    await expect(page).toHaveURL(/checkout-step-one.html/);

    await page.locator('#first-name').fill('Sachin');

    await page.locator('#last-name').fill('Ghimire');

    await page.locator('#postal-code').fill('1528');

    await page.locator('[data-test="continue"]').click();

    await expect(page).toHaveURL(/checkout-step-two.html/);
    
    await page.locator('#finish').click();

    await expect(page.locator('[data-test="complete-header"]')).toHaveText('Thank you for your order!') 

    
    
})