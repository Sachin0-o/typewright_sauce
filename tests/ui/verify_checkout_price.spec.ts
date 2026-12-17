import{test, expect} from '@playwright/test'
import { LoginPage } from '../../pages/LoginPage'

test('Calculate the total price of the product at the check out', async ({page}) =>{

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

    await expect(page.locator('[data-test="subtotal-label"]')).toHaveText('Item total: $39.98');

    await expect(page.locator('[data-test="tax-label"]')).toHaveText('Tax: $3.20');

    await expect(page.locator('[data-test="total-label"]')).toHaveText('Total: $43.18');


})