import { defineConfig } from '@playwright/test';
import dotenv from 'dotenv';

dotenv.config();

export default defineConfig({
  testDir: './tests',
  fullyParallel: false,
  workers: 1,
  reporter: [
    ['list'],
    ['html', { outputFolder: 'playwright-api-report', open: 'never' }],
    ['./src/utils/TestResultReporter.ts'],
    ['allure-playwright', { resultsDir: 'allure-api-results' }],
  ],
  timeout: 60_000,
  projects: [
    {
      name: 'api',
      testMatch: ['**/*-api-test.spec.ts', '**/chat/**/*.spec.ts'],
    },
  ],
});
