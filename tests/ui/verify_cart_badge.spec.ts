import {test, expect} from '@playwright/test'
import { LoginPage } from '../../pages/LoginPage'

test('Verifying the cart badge after adding and removing product', async ({page}) => {

    const loginPage = new LoginPage(page);
    await loginPage.login();

    await expect(page.locator('[data-test="title"]')).toHaveText('Products');

    await page.locator('#add-to-cart-sauce-labs-backpack').click();
    await expect(page.locator('[data-test="shopping-cart-badge"]')).toHaveText('1');


    await page.locator('#add-to-cart-sauce-labs-bike-light').click();
    await expect(page.locator('[data-test="shopping-cart-badge"]')).toHaveText('2');


    await page.locator('#add-to-cart-sauce-labs-bolt-t-shirt').click();
    await expect(page.locator('[data-test="shopping-cart-badge"]')).toHaveText('3');

    await page.locator('#remove-sauce-labs-backpack').click();
    await expect(page.locator('[data-test="shopping-cart-badge"]')).toHaveText('2');

    await page.locator('#remove-sauce-labs-bike-light').click();
    await expect(page.locator('[data-test="shopping-cart-badge"]')).toHaveText('1');

})