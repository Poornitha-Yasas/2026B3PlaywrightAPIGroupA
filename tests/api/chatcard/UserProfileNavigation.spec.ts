import { expect, test } from '../../../src/core/UiTest';
import { SignInFunctions } from '../../../src/functions/SignInFunctions';
import type { Page, Response } from '@playwright/test';

test('opens another professional profile and loads its profile data', async ({ page }: { page: Page }) => {
  await new SignInFunctions(page).signInUsingCredentials();

  const apiResponses = [
    page.waitForResponse((response: Response) => {
      const url = new URL(response.url());
      return url.pathname === '/api/me' && response.request().method() === 'GET';
    }),
    page.waitForResponse((response: Response) => {
      const url = new URL(response.url());
      return url.pathname === '/api/pros/833' && response.request().method() === 'GET';
    }),
    page.waitForResponse((response: Response) => {
      const url = new URL(response.url());
      return url.pathname === '/api/pros/833/my-reviews' && response.request().method() === 'GET';
    }),
  ];

  await page.goto('/profile/833');

  const responses = await Promise.all(apiResponses);
  for (const response of responses) {
    expect([200, 304]).toContain(response.status());
  }
  await expect(page).toHaveURL(/\/profile\/833\/?$/);
});
