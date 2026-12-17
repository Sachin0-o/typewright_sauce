import {test,expect} from '@playwright/test'
import { LoginPage } from '../../pages/LoginPage'

test('adding multiple product to cart ', async ({page}) =>{

    const loginPage = new LoginPage(page);
    await loginPage.login();

    await expect(page.locator('[data-test="title"]')).toHaveText('Products');

    await page.locator('#add-to-cart-sauce-labs-backpack').click();
        await expect(page.locator('[data-test="shopping-cart-badge"]')).toHaveText('1')


    await page.locator('#add-to-cart-sauce-labs-bike-light').click();
        await expect(page.locator('[data-test="shopping-cart-badge"]')).toHaveText('2')


    await page.locator('#add-to-cart-sauce-labs-bolt-t-shirt').click();
    await expect(page.locator('[data-test="shopping-cart-badge"]')).toHaveText('3')


    await page.locator('#add-to-cart-sauce-labs-fleece-jacket').click();
    await expect(page.locator('[data-test="shopping-cart-badge"]')).toHaveText('4')


    await page.locator('#add-to-cart-sauce-labs-onesie').click();
    await expect(page.locator('[data-test="shopping-cart-badge"]')).toHaveText('5')


    await page.locator('[data-test="add-to-cart-test.allthethings()-t-shirt-(red)"]').click();
    await expect(page.locator('[data-test="shopping-cart-badge"]')).toHaveText('6')


})