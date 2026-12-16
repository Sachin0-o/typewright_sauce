import {test, expect} from '@playwright/test';
import { LoginPage } from '../../pages/LoginPage';

test('logs out from the products page', async ({ page }) => {
   
    const loginPage = new LoginPage(page);
    await loginPage.login();
    
    await page.getByRole('button', { name: 'Open Menu' }).click();

    await page.locator('[data-test="logout-sidebar-link"]').click();

    await expect(page).toHaveURL('https://www.saucedemo.com/');

})