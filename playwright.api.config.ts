import { defineConfig } from '@playwright/test';
import dotenv from 'dotenv';

dotenv.config();

export default defineConfig({
  testDir: './tests',
  fullyParallel: false,
  workers: 1,
  use: {
    baseURL: process.env.APP_BASE_URL ?? 'https://test.ineedtofindsomeonefor.com',
    browserName: 'chromium',
    headless: false,
    viewport: { width: 1280, height: 720 },
    trace: 'retain-on-failure',
    screenshot: 'only-on-failure',
    video: 'retain-on-failure',
  },
  reporter: [
    ['list'],
    ['html', { outputFolder: 'playwright-api-report', open: 'never' }],
    ['./src/utils/TestResultReporter.ts'],
    ['allure-playwright', { resultsDir: 'allure-results' }],
  ],
  timeout: 60_000,
  projects: [
    {
      name: 'api',
      testMatch: '**/api/**/*.spec.ts',
      testIgnore: [
        '**/api/authentication/**/*.spec.ts',
      ],
    },
  ],
});
