import type { Page } from '@playwright/test';
import { uiConfig } from '../utils/ConfigReader';

export class NavigationFunctions {
  constructor(private readonly page: Page) {}

  async navigateToSignInPage(): Promise<void> {
    await this.page.goto(uiConfig.loginPath(), { waitUntil: 'domcontentloaded' });
    await this.page.waitForURL((url) => url.pathname === uiConfig.loginPath());
  }

  async navigateToProfilePage(): Promise<void> {
    await this.page.goto(uiConfig.profilePath());
  }
}
