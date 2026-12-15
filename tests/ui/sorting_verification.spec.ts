import {test, expect} from '@playwright/test';
import { LoginPage } from '../../pages/LoginPage';


test('Sorting Product A to Z', async({page}) =>{
   
    const loginPage = new LoginPage(page);
    await loginPage.login();

    await page.locator('[data-test="product-sort-container"]').selectOption('az');


});