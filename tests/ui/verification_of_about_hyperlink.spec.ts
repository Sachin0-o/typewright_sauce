import{test, expect} from '@playwright/test'
import { LoginPage } from '../../pages/LoginPage'

test('Working of About Page Hyperlink', async({ page })=>{

    const loginPage = new LoginPage(page);
    await loginPage.login();

    await page.getByRole('button', { name: 'Open Menu' }).click();

    await page.locator('[data-test="about-sidebar-link"]').click();

    await expect(page).toHaveURL(/.saucelabs.com/);


}) 