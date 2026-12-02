import { expect, type Page } from '@playwright/test';
import { xpath } from '../util/xpath-locators';

export class HomePage {
  constructor(private readonly page: Page) {}

  async waitUntilLoaded(): Promise<void> {
    await expect(xpath(this.page, "span[contains(concat(' ', normalize-space(@class), ' '), ' user-identity ')]")).toBeVisible();
  }

  async greetingText(): Promise<string> {
    return (await xpath(this.page, "span[contains(concat(' ', normalize-space(@class), ' '), ' user-identity ')]").innerText()).trim();
  }
}
