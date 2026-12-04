import { defineConfig } from '@playwright/test';
import dotenv from 'dotenv';

dotenv.config();

export default defineConfig({
  testDir: './tests',
  fullyParallel: false,
  workers: 1,
  retries: Number(process.env.PLAYWRIGHT_RETRIES ?? '0'),
  use: {
    baseURL: process.env.APP_BASE_URL ?? 'https://test.ineedtofindsomeonefor.com',
    browserName: 'chromium',
    headless: process.env.CI === 'true' || process.env.HEADLESS === 'true',
    viewport: { width: 1280, height: 720 },
    trace: 'retain-on-failure',
    screenshot: 'only-on-failure',
    video: 'retain-on-failure',
  },
  reporter: [
    ['list'],
    ['html', { outputFolder: 'playwright-api-report', open: 'never' }],
    ['junit', { outputFile: 'test-results/api-junit.xml' }],
    ['./src/utils/TestResultReporter.ts'],
    ['allure-playwright', { resultsDir: 'allure-results' }],
  ],
  timeout: 60_000,
  projects: [
    {
      name: 'api',
      testMatch: ['**/api/**/*.spec.ts', '**/rating-api-test.spec.ts'],
      testIgnore: [
        '**/api/authentication/**/*.spec.ts',
      ],
    },
  ],
});
