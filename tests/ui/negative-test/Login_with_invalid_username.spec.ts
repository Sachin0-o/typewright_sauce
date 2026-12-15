import {test, expect} from '@playwright/test';

test('Login with invalid username', async ({page}) => {
    // 1. Go to the website
    await page.goto('https://www.saucedemo.com/');

    await page.locator('[data-test="username"]').fill('invalid_user');
    await page.locator('[data-test="password"]').fill('secret_sauce');
    await page.locator('[data-test="login-button"]').click();

    // 2. Verify that the error message is displayed
    const errorMessage = await page.locator('[data-test="error"]').textContent();
    expect(errorMessage).toContain('Epic sadface: Username and password do not match any user in this service');
});