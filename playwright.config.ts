import { defineConfig, devices } from '@playwright/test';
import dotenv from 'dotenv';

dotenv.config();

const baseURL = process.env.APP_BASE_URL ?? 'https://test.ineedtofindsomeonefor.com';
export default defineConfig({
  testDir: './tests',
  fullyParallel: false,
  workers: 1,
  reporter: [
    ['list'],
    ['html', { open: 'never' }],
    ['./src/utils/TestResultReporter.ts'],
  ],
  timeout: 60_000,
  expect: { timeout: 10_000 },
  use: {
    baseURL,
    viewport: { width: 1280, height: 720 },
    trace: 'retain-on-failure',
    screenshot: 'only-on-failure',
    video: 'retain-on-failure',
  },
  projects: [
    {
      name: 'chromium',
      testMatch: '**/ui/**/*.spec.ts',
      use: { ...devices['Desktop Chrome'], browserName: 'chromium' },
    },
    {
      name: 'edge',
      testMatch: '**/ui/**/*.spec.ts',
      use: { browserName: 'chromium', channel: 'msedge' },
    },
    {
      name: 'firefox',
      testMatch: '**/ui/**/*.spec.ts',
      use: { browserName: 'firefox' },
    },
    {
      name: 'api',
      testMatch: '**/*-api-test.spec.ts',
    },
  ],
});
