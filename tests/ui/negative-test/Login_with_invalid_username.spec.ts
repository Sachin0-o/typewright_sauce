import {test, expect} from '@playwright/test';
import { LoginPage } from '../../../pages/LoginPage';

test('Login with invalid username', async ({page}) => {
    const loginPage = new LoginPage(page);
    await loginPage.login('invalid_user', 'secret_sauce');

    // 2. Verify that the error message is displayed
    const errorMessage = await page.locator('[data-test="error"]').textContent();
    expect(errorMessage).toContain('Epic sadface: Username and password do not match any user in this service');
});