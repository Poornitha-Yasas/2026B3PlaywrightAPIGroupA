import { test as base, expect } from '@playwright/test';
import { ProfilePage } from '../pages/profile.page';
import { recordHttpStatus } from '../utils/HttpStatusReporter';

type UiFixtures = {
  profilePage: ProfilePage;
};

/** Shared browser lifecycle and signed-in profile page, analogous to Selenium BaseTest. */
export const test = base.extend<UiFixtures>({
  page: async ({ page }, use, testInfo) => {
    page.on('response', (response) => {
      const url = new URL(response.url());
      const method = response.request().method().toUpperCase();
      if (url.pathname.startsWith('/api/') && ['POST', 'PUT', 'PATCH', 'DELETE'].includes(method)) {
        recordHttpStatus(testInfo, method, response.url(), response.status());
      }
    });
    await use(page);
  },
  profilePage: async ({ page }, use, testInfo) => {
    const profilePage = new ProfilePage(page);
    await profilePage.open();
    // Exclude login and initial profile-load traffic; report only responses from the testcase actions.
    for (let index = testInfo.annotations.length - 1; index >= 0; index -= 1) {
      if (testInfo.annotations[index]?.type === 'http-status') {
        testInfo.annotations.splice(index, 1);
      }
    }
    await use(profilePage);
  },
});

export { expect };
