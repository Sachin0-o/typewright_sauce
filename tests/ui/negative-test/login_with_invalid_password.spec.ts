import {test, expect} from '@playwright/test';
import { LoginPage } from '../../../pages/LoginPage';

test('Login with invalid password', async({page}) =>{
    const loginPage = new LoginPage(page);
    await loginPage.login('standard_user', 'invalid_password');

     const errorMessage = await page.locator('[data-test="error"]').textContent();
    expect(errorMessage).toContain('Epic sadface: Username and password do not match any user in this service');
});