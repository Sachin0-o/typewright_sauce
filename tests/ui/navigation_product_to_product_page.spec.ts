import {test, expect} from '@playwright/test'
import { LoginPage } from '../../pages/LoginPage'


test('Navigation from product to product detail page', async ({ page })=> {

   const loginpage = new LoginPage(page);
   await loginpage.login();

   await page.locator('#item_4_title_link').click();
   await expect(page.locator('[data-test="item-sauce-labs-backpack-img"]')).toBeVisible();
   
   await page.locator('[data-test="back-to-products"]').click();
   await page.locator('#item_0_title_link').click();
   await expect(page.locator('[data-test="item-sauce-labs-bike-light-img"]')).toBeVisible();

   await page.locator('[data-test="back-to-products"]').click();
   await page.locator('#item_1_title_link').click();
   await expect(page.locator('[data-test="item-sauce-labs-bolt-t-shirt-img"]')).toBeVisible();
   
   await page.locator('[data-test="back-to-products"]').click();
   await page.locator('#item_5_title_link').click();
   await expect(page.locator('[data-test="item-sauce-labs-fleece-jacket-img"]')).toBeVisible();

   await page.locator('[data-test="back-to-products"]').click();
   await page.locator('#item_2_title_link').click();
   await expect(page.locator('[data-test="item-sauce-labs-onesie-img"]')).toBeVisible();
   
   await page.locator('[data-test="back-to-products"]').click();
   await page.locator('#item_3_title_link').click();
   await expect(page.locator('[data-test="item-test.allthethings()-t-shirt-(red)-img"]')).toBeVisible();
   
})
