import {test, expect} from '@playwright/test';

test('Login with invalid password', async({page}) =>{

    await page.goto('https://www.saucedemo.com/');

    await page.locator('[data-test="username"]').fill('standard_user');
    await page.locator('[data-test="password"]').fill('invalid_password');
    await page.locator('[data-test="login-button"]').click();   

     const errorMessage = await page.locator('[data-test="error"]').textContent();
    expect(errorMessage).toContain('Epic sadface: Username and password do not match any user in this service');
});