import{test, expect} from '@playwright/test'
import { LoginPage } from '../../pages/LoginPage'

test('Verifying product details', async ({page}) =>{

    const loginPage = new LoginPage(page);
    await loginPage.login();
    await page.locator('#item_4_title_link').click();
    await expect(page.locator('[data-test="item-sauce-labs-backpack-img"]')).toBeVisible();
    await expect(page.locator('[data-test="inventory-item-desc"]')).toHaveText('carry.allTheThings() with the sleek, streamlined Sly Pack that melds uncompromising style with unequaled laptop and tablet protection.')
    await expect(page.locator('[data-test="inventory-item-price"]')).toHaveText('$29.99');

    await page.locator('[data-test="back-to-products"]').click();
    await page.locator('#item_0_title_link').click();
    await expect(page.locator('[data-test="item-sauce-labs-bike-light-img"]')).toBeVisible();
    await expect(page.locator('[data-test="inventory-item-desc"]')).toHaveText("A red light isn't the desired state in testing but it sure helps when riding your bike at night. Water-resistant with 3 lighting modes, 1 AAA battery included.");
    await expect(page.locator('[data-test="inventory-item-price"]')).toHaveText('$9.99');

    await page.locator('[data-test="back-to-products"]').click();
    await page.locator('#item_1_title_link').click();
    await expect(page.locator('[data-test="item-sauce-labs-bolt-t-shirt-img"]')).toBeVisible();
    await expect(page.locator('[data-test="inventory-item-desc"]')).toHaveText("Get your testing superhero on with the Sauce Labs bolt T-shirt. From American Apparel, 100% ringspun combed cotton, heather gray with red bolt.");
    await expect(page.locator('[data-test="inventory-item-price"]')).toHaveText('$15.99')
   
    await page.locator('[data-test="back-to-products"]').click();
    await page.locator('#item_5_title_link').click();
    await expect(page.locator('[data-test="item-sauce-labs-fleece-jacket-img"]')).toBeVisible();
    await expect(page.locator('[data-test="inventory-item-desc"]')).toHaveText("It's not every day that you come across a midweight quarter-zip fleece jacket capable of handling everything from a relaxing day outdoors to a busy day at the office.");
    await expect(page.locator('[data-test="inventory-item-price"]')).toHaveText('$49.99')

    await page.locator('[data-test="back-to-products"]').click();
    await page.locator('#item_2_title_link').click();
    await expect(page.locator('[data-test="item-sauce-labs-onesie-img"]')).toBeVisible();
    await expect(page.locator('[data-test="inventory-item-desc"]')).toHaveText("Rib snap infant onesie for the junior automation engineer in development. Reinforced 3-snap bottom closure, two-needle hemmed sleeved and bottom won't unravel.");
    await expect(page.locator('[data-test="inventory-item-price"]')).toHaveText('$7.99')
   
    await page.locator('[data-test="back-to-products"]').click();
    await page.locator('#item_3_title_link').click();
    await expect(page.locator('[data-test="item-test.allthethings()-t-shirt-(red)-img"]')).toBeVisible();
    await expect(page.locator('[data-test="inventory-item-desc"]')).toHaveText("This classic Sauce Labs t-shirt is perfect to wear when cozying up to your keyboard to automate a few tests. Super-soft and comfy ringspun combed cotton.");
    await expect(page.locator('[data-test="inventory-item-price"]')).toHaveText('$15.99')
   
})