
import { defineConfig, devices } from '@playwright/test';
import { ENV } from './src/config/env.config';

export default defineConfig({
  testDir: './tests',

  use: {
    baseURL: ENV.BASE_URL,

    screenshot: 'only-on-failure',
    video: 'retain-on-failure',
    trace: 'retain-on-failure',
  },

  projects: [
    {
      name: 'chrome',
      use: {
        ...devices['Desktop Chrome'],
        channel: 'chrome',
        headless: false,
      },
    },
  ],

  fullyParallel: true,
  workers: 1,

  reporter: [
    ['list'],
    ['html', { open: 'never' }],
  ],
});


