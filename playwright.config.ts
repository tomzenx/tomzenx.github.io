import { defineConfig, devices } from '@playwright/test';

export default defineConfig({
  testDir: './tests',
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 1 : 0,
  reporter: [['list'], ['html', { open: 'never' }]],
  use: {
    baseURL: process.env.BASE_URL ?? 'http://localhost:3107',
    trace: 'retain-on-failure',
    video: 'retain-on-failure',
    screenshot: 'only-on-failure',
  },
  expect: {
    toHaveScreenshot: { maxDiffPixelRatio: 0.02 },
  },
  projects: [
    { name: 'chromium',      use: { ...devices['Desktop Chrome'] } },
    { name: 'webkit',        use: { ...devices['Desktop Safari'] } },
    { name: 'firefox',       use: { ...devices['Desktop Firefox'] } },
    { name: 'mobile-chrome', use: { ...devices['Pixel 7'] } },
    { name: 'mobile-safari', use: { ...devices['iPhone 14'] } },
  ],
  webServer: process.env.SKIP_WEB_SERVER
    ? undefined
    : {
        // Production server on a spare port: dev-server HMR reload-loops under automated browsers.
        command: 'npm run build && npx next start -p 3107',
        url: 'http://localhost:3107',
        reuseExistingServer: !process.env.CI,
        timeout: 300_000,
      },
});
