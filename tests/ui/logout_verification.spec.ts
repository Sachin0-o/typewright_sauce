import {test, expect} from '@playwright/test';
import { LoginPage } from '../../pages/LoginPage';

test('Adding product to cart', async({page}) =>{
   
    const loginPage = new LoginPage(page);
    await loginPage.login();
    
    await page.locator('[data-test="open-menu"]').click();

    await page.locator('[data-test="logout-sidebar-link"]').click();

    await expect(page).toHaveURL('https://www.saucedemo.com/');

})