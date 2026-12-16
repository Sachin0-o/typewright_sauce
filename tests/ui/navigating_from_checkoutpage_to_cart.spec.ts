import {test, expect} from '@playwright/test'
import { LoginPage } from '../../pages/LoginPage'

test('Verifying the checkout without adding the product to the cart', async ({ page }) => {

    const loginPage = new LoginPage(page);
    await loginPage.login();
    await page.locator('[data-test="shopping-cart-link"]').click();
    await page.locator('[data-test="checkout"]').click();
    await page.locator('#cancel').click();
    await expect(page).toHaveURL('cart.html')
    await expect(page.locator('[data-test="title"]')).toHaveText('Your Cart');
})
