// playwright.config.js
import { defineConfig } from '@playwright/test';

export default defineConfig({
  // Test directory
  testDir: './tests',

  // Timeout per test (slow external site)
  timeout: 60 * 1000,

  // Expect timeout
  expect: {
    timeout: 10 * 1000,
  },

  // Run tests in parallel
  fullyParallel: true,

  // Fail the build on CI if test.only is left in the source code
  forbidOnly: !!process.env.CI,

  // Retry on failure
  retries: process.env.CI ? 2 : 1,

  // Workers
  workers: process.env.CI ? 1 : undefined,

  // Reporter (HTML + console list)
  reporter: [
    ['list'],
    ['html', { open: 'never', outputFolder: 'playwright-report' }] // explicit output folder
  ],

  // Shared settings for all tests
  use: {
    headless: true,                    // run in headless mode
    screenshot: 'only-on-failure',     // take screenshot on failure
    video: 'retain-on-failure',        // video recording on failure
    trace: 'retain-on-failure',        // trace on failure
    navigationTimeout: 30 * 1000,
    actionTimeout: 15 * 1000,
    baseURL: 'https://tamil.changathi.com/',
    viewport: { width: 1280, height: 800 },
    ignoreHTTPSErrors: true,
  },

  // Browser projects
  projects: [
    { name: 'Chromium', use: { browserName: 'chromium' } },
    { name: 'Firefox', use: { browserName: 'firefox' } },
    { name: 'WebKit', use: { browserName: 'webkit' } }
  ],
});
