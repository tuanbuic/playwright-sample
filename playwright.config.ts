import { defineConfig, devices } from '@playwright/test';
import { Config } from './src/config/env.config';

export default defineConfig({
  testDir: './src/tests',
  timeout: 30 * 1000,
  retries: 1,
  reporter: [['html', { outputFolder: 'reports/html' }]],
  use: {
    baseURL: Config.baseUrl,
    headless: true,
    screenshot: 'only-on-failure',
    video: 'retain-on-failure',
    trace: 'retain-on-failure'
  },
  projects: [
    { name: 'chromium', use: { ...devices['Desktop Chrome'] } },
    { name: 'firefox', use: { ...devices['Desktop Firefox'] } },
    { name: 'webkit', use: { ...devices['Desktop Safari'] } }
  ]
});
