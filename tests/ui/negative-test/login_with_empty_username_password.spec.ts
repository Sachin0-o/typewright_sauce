import {test, expect} from '@playwright/test';

test('Login with empty username and password', async({page}) =>{

    await page.goto('https://www.saucedemo.com/');

    await page.locator('[data-test="username"]').fill('');
    await page.locator('[data-test="password"]').fill('');
    await page.locator('[data-test="login-button"]').click();   

    const errorMessage = await page.locator('[data-test="error"]').textContent();
    expect(errorMessage).toContain('Epic sadface: Username is required');
});
