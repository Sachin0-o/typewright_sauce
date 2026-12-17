import{test, expect} from '@playwright/test'
import { LoginPage } from '../../pages/LoginPage';

test('Reseting the app', async ({page}) =>{

    const loginPage = new LoginPage(page);
        await loginPage.login();

        await expect(page).toHaveURL(/inventory.html/);
        await expect(page.locator('[data-test="title"]')).toHaveText('Products');

        await page.locator('[data-test="product-sort-container"]').click();
    
        await page.locator('[data-test="product-sort-container"]').selectOption('lohi');

        await page.locator('[data-test="add-to-cart-sauce-labs-bike-light"]').click();

        await page.getByRole('button', { name: 'Open Menu' }).click();

        await page.locator('[data-test="reset-sidebar-link"]').click();



})