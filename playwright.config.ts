import { defineConfig, devices } from '@playwright/test';
import dotenv from 'dotenv';

dotenv.config();

const baseURL = process.env.APP_BASE_URL ?? 'https://test.ineedtofindsomeonefor.com';

export default defineConfig({
  testDir: './tests',
  fullyParallel: false,
  workers: 1,
  retries: Number(process.env.PLAYWRIGHT_RETRIES ?? '0'),
  reporter: [
    ['list'],
    ['html', { open: 'never' }],
    ['junit', { outputFile: 'test-results/ui-junit.xml' }],
    ['./src/utils/TestResultReporter.ts'],
    ['allure-playwright', { resultsDir: 'allure-results' }],
  ],
  timeout: 60_000,
  expect: { timeout: 10_000 },
  use: {
    baseURL,
    headless: process.env.CI === 'true' || process.env.HEADLESS === 'true',
    viewport: { width: 1280, height: 720 },
    trace: 'retain-on-failure',
    screenshot: 'only-on-failure',
    video: 'retain-on-failure',
  },
  projects: [
    {
      name: 'chromium',
      testMatch: [
        '**/ui/**/*.spec.ts',
        '**/api/authentication/**/*.spec.ts',
        '**/UserProfileNavigation.spec.ts',
      ],
      use: { ...devices['Desktop Chrome'], browserName: 'chromium' },
    },
  ],
});
