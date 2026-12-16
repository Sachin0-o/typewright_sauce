import {test, expect} from '@playwright/test';
import { LoginPage } from '../../pages/LoginPage';


test('Sorting Product Z to A', async({page}) =>{
   
    const loginPage = new LoginPage(page);
    await loginPage.login();

    const firstProcuct = page.locator('.inventory_item_name').first();
    await page.locator('[data-test="product-sort-container"]').selectOption('za');

    await expect(firstProcuct).toHaveText('Test.allTheThings() T-Shirt (Red)');
    
});

test('Sorting Product a to Z', async({page}) =>{
   
    const loginPage = new LoginPage(page);
    await loginPage.login();

    const firstProcuct = page.locator('.inventory_item_name').first();
    await page.locator('[data-test="product-sort-container"]').selectOption('az');

    await expect(firstProcuct).toHaveText('Sauce Labs Backpack');
    
});