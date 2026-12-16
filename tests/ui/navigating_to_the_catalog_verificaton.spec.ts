import {test, expect} from '@playwright/test'
import { LoginPage} from '../../pages/LoginPage'


test('Navigating through the catalog in Dynamic Catalog', async ({page}) =>{

  const loginPage = new LoginPage(page);
  await loginPage.login();
  await page.getByRole('button', { name: 'Open Menu' }).click();

  await page.getByRole('button',{name: 'Dynamic Catalog'}).click();

  await page.getByRole('button', {name: 'Lazy Load'}).click();

  const product = page.getByText('Sauce Labs Fleece Jacket (XS)', { exact: true });

  await product.scrollIntoViewIfNeeded();
  await expect(product).toBeVisible();

})