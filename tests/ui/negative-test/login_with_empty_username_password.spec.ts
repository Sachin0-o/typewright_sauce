import {test, expect} from '@playwright/test';
import { LoginPage } from '../../../pages/LoginPage';

test('Login with empty username and password', async({page}) =>{
    const loginPage = new LoginPage(page);
    await loginPage.login('', '');

    const errorMessage = await page.locator('[data-test="error"]').textContent();
    expect(errorMessage).toContain('Epic sadface: Username is required');
});
