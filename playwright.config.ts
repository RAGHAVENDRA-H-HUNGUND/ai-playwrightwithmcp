import { defineConfig, devices } from '@playwright/test';
import { CONFIG } from './config/constants';

export default defineConfig({
  testDir: './tests',
  fullyParallel: false,
  forbidOnly: process.env.CI ? true : false,
  retries: process.env.CI ? 2 : 0,
  workers: CONFIG.TEST.WORKERS,
  timeout: CONFIG.TIMEOUTS.TEST_TIMEOUT,
  reporter: [
    ['html', { outputFolder: CONFIG.REPORT.HTML_REPORT_FOLDER }],
    ['json', { outputFile: CONFIG.REPORT.JSON_REPORT_FILE }],
    ['junit', { outputFile: CONFIG.REPORT.JUNIT_REPORT_FILE }],
    ['list']
  ],
  use: {
    baseURL: CONFIG.APP.BASE_URL,
    trace: 'on-first-retry',
    screenshot: CONFIG.TEST.SCREENSHOT_ON_FAILURE ? 'only-on-failure' : 'off',
    video: CONFIG.TEST.VIDEO_ON_FAILURE ? 'retain-on-failure' : 'off',
    viewport: {
      width: CONFIG.TEST.VIEWPORT.WIDTH,
      height: CONFIG.TEST.VIEWPORT.HEIGHT,
    },
  },

  projects: [
    {
      name: CONFIG.TEST.BROWSER,
      use: { ...devices['Desktop Chrome'] },
    },
  ],
});
