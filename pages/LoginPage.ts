import { Page, Locator, expect } from '@playwright/test';

export class LoginPage {
  readonly page: Page;
  readonly usernameInput: Locator;
  readonly passwordInput: Locator;
  readonly loginButton: Locator;

  constructor(page: Page) {
    this.page = page;
    this.usernameInput = page.locator('[data-test="username"]');
    this.passwordInput = page.locator('[data-test="password"]');
    this.loginButton = page.locator('[data-test="login-button"]');
  }

  async goto(): Promise<void> {
    await this.page.goto('/', { waitUntil: 'domcontentloaded', timeout: 30000 });
  }

  async login(username?: string, password?: string): Promise<void> {
    const resolvedUsername = username ?? process.env.SAUCE_USERNAME;
    const resolvedPassword = password ?? process.env.SAUCE_PASSWORD;

    if (resolvedUsername === undefined) {
      throw new Error('SAUCE_USERNAME is not set.');
    }
    if (resolvedPassword === undefined) {
      throw new Error('SAUCE_PASSWORD is not set.');
    }

    await this.goto();
    await expect(this.usernameInput).toBeVisible();
    await this.usernameInput.fill(resolvedUsername);
    await this.passwordInput.fill(resolvedPassword);
    await this.loginButton.click();
  }

  async expectInventoryPage(): Promise<void> {
    await expect(this.page).toHaveURL(/.*inventory\.html/);
  }
}