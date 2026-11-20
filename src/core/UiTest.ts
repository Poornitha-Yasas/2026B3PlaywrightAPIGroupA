import { test as base, expect } from '@playwright/test';
import { ProfilePage } from '../pages/profile.page';

type UiFixtures = {
  profilePage: ProfilePage;
};

/** Shared browser lifecycle and signed-in profile page, analogous to Selenium BaseTest. */
export const test = base.extend<UiFixtures>({
  profilePage: async ({ page }, use) => {
    const profilePage = new ProfilePage(page);
    await profilePage.open();
    await use(profilePage);
  },
});

export { expect };
