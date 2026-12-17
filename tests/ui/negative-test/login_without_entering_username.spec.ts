import{test, expect} from '@playwright/test'
import { LoginPage } from '../../../pages/LoginPage'

test('Login without username', async ({page}) => {

    const loginPage = new LoginPage(page);
    await loginPage.login('','sacret');

    await expect(page.locator('[data-test="error"]')).toHaveText('Epic sadface: Username is required');

})

