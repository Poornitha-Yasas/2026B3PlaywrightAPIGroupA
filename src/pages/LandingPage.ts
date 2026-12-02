import type { Page } from '@playwright/test';
import { byLink } from '../util/xpath-locators';

export class LandingPage {
  constructor(private readonly page: Page) {}

  async open(): Promise<void> {
    await this.page.goto('/');
  }

  async openSignIn(): Promise<void> {
    await byLink(this.page, /sign\s*in/i).click();
  }
}
