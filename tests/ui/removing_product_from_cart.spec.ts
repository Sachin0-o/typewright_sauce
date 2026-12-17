import {test, expect} from '@playwright/test'
import { LoginPage } from '../../pages/LoginPage'

test('Removing the product from the cart', async({page}) =>{

    const loginPage=new LoginPage(page);
    await loginPage.login();
    //await expect(page.locator('[data-test="title"])')).toHaveText('Products');

    await page.locator('[data-test="add-to-cart-sauce-labs-backpack"]').click();
    await page.locator('[data-test="add-to-cart-sauce-labs-bike-light"]').click();
    await page.locator('[data-test="add-to-cart-sauce-labs-bolt-t-shirt"]').click();
    await page.locator('[data-test="add-to-cart-sauce-labs-fleece-jacket"]').click();
    await page.locator('[data-test="add-to-cart-sauce-labs-onesie"]').click();
    await page.locator('[data-test="add-to-cart-test.allthethings()-t-shirt-(red)"]').click();
    await page.locator('[data-test="shopping-cart-badge"]').click();
    await expect(page.locator('[data-test="title"]')).toHaveText('Your Cart');



    await page.locator('[data-test="remove-sauce-labs-backpack"]').click();
    await page.locator('[data-test="remove-cart-sauce-labs-bike-light"]').click();
    await page.locator('[data-test="remove-cart-sauce-labs-bolt-t-shirt"]').click();
    await page.locator('[data-test="remove-cart-sauce-labs-fleece-jacket"]').click();
    await page.locator('[data-test="remove-cart-sauce-labs-onesie"]').click();
    await page.locator('[data-test="remove-cart-test.allthethings()-t-shirt-(red)"]').click();

    await expect(page.locator('[data-test="shopping-cart-badge"]')).toHaveText('0');
}
)