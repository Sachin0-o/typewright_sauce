import {test, expect} from '@playwright/test';
import { LoginPage } from '../../pages/LoginPage';


test('Sorting Product from low to high', async({page}) =>{
   
    const loginPage = new LoginPage(page);
    await loginPage.login();

    const firstProcuct = page.locator('.inventory_item_name').first();
    await page.locator('[data-test="product-sort-container"]').selectOption('lohi');

    await expect(firstProcuct).toHaveText('Sauce Labs Onesie')
    
});


test('Sorting Product from high to low', async({page}) =>{
   
    const loginPage = new LoginPage(page);
    await loginPage.login();

    const firstProcuct = page.locator('.inventory_item_name').first();
    await page.locator('[data-test="product-sort-container"]').selectOption('hilo');

    await expect(firstProcuct).toHaveText('Sauce Labs Fleece Jacket');
    
});