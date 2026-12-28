// End-to-end tests of the production build in a real browser. `npm run e2e` builds first.
const { defineConfig } = require('@playwright/test');

module.exports = defineConfig({
  testDir: 'e2e',
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  reporter: 'list',
  use: {
    baseURL: 'http://127.0.0.1:4300',
    screenshot: 'only-on-failure',
    // Use an installed Chrome when CHROME_BIN names one, instead of the browser Playwright downloads.
    launchOptions: { executablePath: process.env.CHROME_BIN || undefined }
  },
  webServer: {
    command: 'node scripts/serve-dist.js dist 4300',
    url: 'http://127.0.0.1:4300',
    reuseExistingServer: false
  }
});
