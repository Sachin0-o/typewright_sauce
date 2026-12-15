import {test, expect} from '@playwright/test';
import { LoginPage } from '../../pages/LoginPage';

test('Adding product to cart', async({page}) =>{
   
    const loginPage = new LoginPage(page);
    await loginPage.login();

    await expect(page.locator('[data-test="social-x"]')).toHaveAttribute('href','https://x.com/saucelabs')
    await expect(page.locator('[data-test="social-facebook"]')).toHaveAttribute('href','https://www.facebook.com/saucelabs')
    await expect(page.locator('[data-test="social-linkedin"]')).toHaveAttribute('href','https://www.linkedin.com/company/sauce-labs/')

})

