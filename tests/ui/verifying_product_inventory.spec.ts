import {test, expect} from "@playwright/test"
import { LoginPage } from "../../pages/LoginPage"

test('Verifying Product inventory', async ({ page }) =>{

    const loginPage = new LoginPage(page);
    await loginPage.login();

    await expect(page.locator('[data-test="title"]')).toHaveText('Products');

    await expect(page.locator('.inventory_item')).toHaveCount(6);

    await expect(page.locator('.inventory_item_label')).toHaveCount(6);

    await expect(page.locator('.pricebar')).toHaveCount(6)

})