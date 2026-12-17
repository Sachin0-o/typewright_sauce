import {test, expect} from '@playwright/test'
import { LoginPage } from '../../../pages/LoginPage'

test('Login with locked out user', async({page}) =>{

    const loginPage = new LoginPage(page);
    await loginPage.login('locked_out_user','secret_sauce');


    await expect(page.locator('[data-test="error"]')).toHaveText('Epic sadface: Sorry, this user has been locked out.');

}
)