import {test, expect} from '@playwright/test';
import { LoginPage } from '../../pages/LoginPage';


test('Adding product to cart', async({page}, testInfo) =>{
    const reportData = {
        products: [
            'Sauce Labs Backpack',
            'Sauce Labs Bike Light',
            'Sauce Labs Bolt T-Shirt',
            'Sauce Labs Fleece Jacket',
            'Sauce Labs Onesie',
            'Test.allTheThings() T-Shirt (Red)',
        ],
        expectedCartCount: 6,
    };

    await testInfo.attach('test-data.json', {
        body: Buffer.from(JSON.stringify(reportData, null, 2)),
        contentType: 'application/json',
    });

    const loginPage = new LoginPage(page);
    await loginPage.login();

    await page.locator('[data-test="add-to-cart-sauce-labs-backpack"]').click();
    await page.locator('[data-test="add-to-cart-sauce-labs-bike-light"]').click();
    await page.locator('[data-test="add-to-cart-sauce-labs-bolt-t-shirt"]').click();
    await page.locator('[data-test="add-to-cart-sauce-labs-fleece-jacket"]').click();
    await page.locator('[data-test="add-to-cart-sauce-labs-onesie"]').click();
    await page.locator('[data-test="add-to-cart-test.allthethings()-t-shirt-(red)"]').click();

    await expect(page.locator('[data-test="shopping-cart-badge"]')).toHaveText('6')

    
})

