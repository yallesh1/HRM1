// @ts-check
import { defineConfig, devices } from '@playwright/test';
import dotenv from 'dotenv';

// Load environment variables from .env file
dotenv.config();

/**
 * @see https://playwright.dev/docs/test-configuration
 */
export default defineConfig({
  testDir: './tests',
  timeout: parseInt(process.env.TIMEOUT) || 60000,  // Use env variable or default
  /* Run tests in files in parallel */
  fullyParallel: true,
  /* Fail the build on CI if you accidentally left test.only in the source code. */
  forbidOnly: !!process.env.CI,
  /* Retry on CI only */
  retries: process.env.CI ? 2 : 0,
  /* Opt out of parallel tests on CI. */
  workers: process.env.CI ? 1 : 2,  // Limit to 2 workers to avoid resource issues
  /* Reporter to use. See https://playwright.dev/docs/test-reporters */
  reporter: [
    ['html', { open: 'never' }],
  ['json', { outputFile: 'test-results/results.json' }]
],
  /* Shared settings for all the projects below. See https://playwright.dev/docs/api/class-testoptions. */
  use: {
    /* Base URL to use in actions like `await page.goto('')`. */
    baseURL: process.env.BASE_URL || 'https://opensource-demo.orangehrmlive.com/',
    
    /* Collect trace when retrying the failed test. See https://playwright.dev/docs/trace-viewer */
    trace: 'on-first-retry',
    screenshot: process.env.SCREENSHOT_ON_FAILURE === 'true' ? 'only-on-failure' : 'off',
    video: process.env.VIDEO_ON_FAILURE === 'true' ? 'retain-on-failure' : 'off',
    
    /* Navigation timeout */
    navigationTimeout: 30000,
  },

  /* Configure projects for major browsers */
  projects: [
    // Setup project - runs first to authenticate
    {
      name: 'setup',
      testMatch: /.*\.setup\.js/,
    },
    
    // Login tests - WITHOUT storage state (needs fresh login page)
    {
      name: 'login-tests',
      testMatch: /.*login.*\.spec\.js/,  // Matches login.spec.js and login-extended.spec.js
      use: { ...devices['Desktop Chrome'] },
    },
    
    // Utility tests - no auth needed
    {
      name: 'utils-tests',
      testMatch: /.*utils\.spec\.js/,
      use: { ...devices['Desktop Chrome'] },
    },
    
    // All other tests - WITH storage state (already logged in)
    {
      name: 'chromium',
      testIgnore: ['**/login*.spec.js', '**/utils.spec.js', '**/*.setup.js'],
      use: {
        ...devices['Desktop Chrome'],
        storageState: 'playwright/.auth/user.json',
      },
      dependencies: ['setup'],
    },
  ],

  /* Run your local dev server before starting the tests */
  // webServer: {
  //   command: 'npm run start',
  //   url: 'http://localhost:3000',
  //   reuseExistingServer: !process.env.CI,
  // },
});

