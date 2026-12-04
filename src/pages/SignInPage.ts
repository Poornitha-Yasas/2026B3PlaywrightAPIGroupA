import { expect, type Page } from '@playwright/test';
import { xpath } from '../util/xpath-locators';
import { uiConfig } from '../utils/ConfigReader';

export class SignInPage {
  constructor(private readonly page: Page) {}

  private get email() {
    return xpath(this.page, "input[@type='email' or @autocomplete='email' or contains(@placeholder, '@')]").first();
  }

  private get password() {
    return xpath(this.page, "input[@type='password']").first();
  }

  async waitUntilLoaded(): Promise<void> {
    await expect(this.email).toBeVisible();
    await expect(this.password).toBeVisible();
  }

  async signIn(email = uiConfig.email(), password = uiConfig.password()): Promise<void> {
    if (!email || !password) {
      throw new Error('Set PROFILE_EMAIL/PROFILE_PASSWORD or EMAIL/PASSWORD in .env to run UI tests.');
    }
    await this.waitUntilLoaded();
    await this.email.fill(email);
    await this.password.fill(password);
    await this.page.getByRole('button', { name: 'Sign in', exact: true }).click();
  }
}
