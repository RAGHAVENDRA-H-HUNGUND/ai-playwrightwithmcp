# Configuration Guide

## Framework Configuration

This guide explains all configuration options for the AI Playwright Test Framework.

---

## Playwright Configuration

File: `playwright.config.ts`

### Basic Configuration

```typescript
{
  // Test directory
  testDir: './tests',
  
  // Run tests sequentially
  fullyParallel: false,
  
  // Prevent CI from running only tests marked with `test.only()`
  forbidOnly: process.env.CI ? true : false,
  
  // Retry failed tests (0 on local, 2 on CI)
  retries: process.env.CI ? 2 : 0,
  
  // Number of parallel workers
  workers: process.env.CI ? 1 : 1,
  
  // Test timeout in milliseconds
  timeout: 30000,
}
```

### Reporter Configuration

```typescript
reporter: [
  ['html', { outputFolder: 'reports/html' }],        // HTML report
  ['json', { outputFile: 'reports/json/results.json' }], // JSON report
  ['junit', { outputFile: 'reports/junit/results.xml' }], // JUnit report
  ['list']                                           // Console output
],
```

### Browser Configuration

```typescript
use: {
  // Base URL for all tests
  baseURL: 'https://opensource-demo.orangehrmlive.com',
  
  // Record trace for debugging
  trace: 'on-first-retry',  // 'on-first-retry' | 'on' | 'off'
  
  // Screenshot behavior
  screenshot: 'only-on-failure',  // 'only-on-failure' | 'on' | 'off'
  
  // Video recording
  video: 'retain-on-failure',  // 'retain-on-failure' | 'on-first-retry' | 'on' | 'off'
  
  // Accept permission dialogs
  acceptDownloads: true,
  
  // Viewport size
  viewport: { width: 1280, height: 720 },
  
  // Ignore HTTPS errors (for self-signed certs)
  ignoreHTTPSErrors: false,
},
```

### Project Configuration

```typescript
projects: [
  {
    name: 'chromium',
    use: { ...devices['Desktop Chrome'] },
  },
  {
    name: 'firefox',
    use: { ...devices['Desktop Firefox'] },
  },
  {
    name: 'webkit',
    use: { ...devices['Desktop Safari'] },
  },
],
```

---

## Package.json Scripts

File: `package.json`

```json
{
  "scripts": {
    "test": "playwright test",
    "test:debug": "playwright test --debug",
    "test:report": "playwright test && playwright show-report"
  }
}
```

### Adding Custom Scripts

```json
{
  "scripts": {
    "test": "playwright test",
    "test:headed": "playwright test --headed",
    "test:single": "playwright test --workers=1",
    "test:chrome": "playwright test --project=chromium",
    "test:parallel": "playwright test --workers=4",
    "test:ui": "playwright test --ui",
    "analyze": "ts-node src/analyzer/loginPageAnalyzer.ts",
    "run:main": "ts-node src/index.ts"
  }
}
```

---

## Environment Configuration

File: `.env` (Create if doesn't exist)

```env
# Application URL
BASE_URL=https://opensource-demo.orangehrmlive.com

# Test Configuration
DEBUG=false
TEST_TIMEOUT=30000
HEADLESS=true

# Browser Configuration
BROWSER=chromium
VIEWPORT_WIDTH=1280
VIEWPORT_HEIGHT=720

# Retry Configuration
RETRIES=0
MAX_WORKERS=1

# Report Configuration
REPORT_FORMAT=html
SCREENSHOT_ON_FAILURE=true
VIDEO_ON_FAILURE=true
```

### Using Environment Variables

In tests:

```typescript
const baseUrl = process.env.BASE_URL || 'https://...';
const timeout = parseInt(process.env.TEST_TIMEOUT || '30000');
const headless = process.env.HEADLESS !== 'false';
```

In config:

```typescript
use: {
  baseURL: process.env.BASE_URL,
  timeout: parseInt(process.env.TEST_TIMEOUT || '30000'),
}
```

---

## Test Data Configuration

File: `data/login_test_data.json`

### Test Data Structure

```json
{
  "testId": "LOGIN_001",
  "testName": "Valid login with correct credentials",
  "username": "Admin",
  "password": "admin123",
  "expectedResult": "Login successful",
  "expectedUrl": "https://opensource-demo.orangehrmlive.com/web/index.php/dashboard/index",
  "testType": "positive",
  "shouldNavigate": true,
  "expectedErrorMessage": null,
  "validationType": null
}
```

### Configuration Fields

| Field | Type | Required | Description |
|-------|------|----------|-------------|
| testId | string | Yes | Unique identifier |
| testName | string | Yes | Test description |
| username | string | Yes | Username to test |
| password | string | Yes | Password to test |
| expectedResult | string | Yes | Result description |
| testType | string | Yes | "positive" or "negative" |
| expectedUrl | string | No | Expected navigation URL |
| expectedErrorMessage | string | No | Expected error text |
| shouldNavigate | boolean | No | Should navigate after login |
| validationType | string | No | Type of validation |

---

## TypeScript Configuration

File: `tsconfig.json`

```json
{
  "compilerOptions": {
    "target": "ES2020",
    "module": "commonjs",
    "lib": ["ES2020"],
    "outDir": "./dist",
    "rootDir": "./src",
    "strict": true,
    "esModuleInterop": true,
    "skipLibCheck": true,
    "forceConsistentCasingInFileNames": true,
    "resolveJsonModule": true,
    "declaration": true,
    "declarationMap": true,
    "sourceMap": true
  },
  "include": ["src/**/*"],
  "exclude": ["node_modules", "dist"]
}
```

---

## Application Configuration

File: `config/config.ts`

```typescript
export const config = {
  // Application Details
  app: {
    name: 'OrangeHRM',
    url: 'https://opensource-demo.orangehrmlive.com',
    loginPage: '/web/index.php/auth/login',
    dashboardPage: '/web/index.php/dashboard/index',
  },

  // Test Credentials
  credentials: {
    username: 'Admin',
    password: 'admin123',
  },

  // Timeouts (in milliseconds)
  timeouts: {
    navigation: 30000,
    action: 10000,
    element: 5000,
  },

  // Selectors
  selectors: {
    username: 'input[name="username"]',
    password: 'input[name="password"]',
    loginButton: 'button:has-text("Login")',
  },

  // Reporting
  reporting: {
    generateHtml: true,
    generateJson: true,
    generateJunit: true,
    screenshotOnFailure: true,
    videoOnFailure: true,
    traceOnFailure: true,
  },

  // Execution
  execution: {
    parallel: false,
    workers: 1,
    retries: 0,
    timeout: 30000,
  },
};
```

---

## Advanced Configurations

### Multi-Browser Testing

In `playwright.config.ts`:

```typescript
projects: [
  {
    name: 'chromium',
    use: { ...devices['Desktop Chrome'] },
  },
  {
    name: 'firefox',
    use: { ...devices['Desktop Firefox'] },
  },
  {
    name: 'webkit',
    use: { ...devices['Desktop Safari'] },
  },
  {
    name: 'mobile-chrome',
    use: { ...devices['Pixel 5'] },
  },
],
```

Run specific project:

```bash
npx playwright test --project=firefox
```

### Global Setup/Teardown

Create `playwright-global-setup.ts`:

```typescript
import { chromium, FullConfig } from '@playwright/test';

async function globalSetup(config: FullConfig) {
  // Setup code here
  console.log('Setting up tests...');
}

export default globalSetup;
```

Reference in config:

```typescript
{
  globalSetup: './playwright-global-setup.ts',
}
```

### Conditional Configuration

```typescript
const config = {
  retries: process.env.CI ? 2 : 0,
  workers: process.env.CI ? 1 : 4,
  reporter: process.env.CI ? 'junit' : 'html',
};
```

### Custom Reporters

```typescript
reporter: [
  ['html'],
  ['json'],
  ['junit'],
  ['./custom-reporter.ts'], // Your custom reporter
],
```

---

## Performance Tuning

### Optimize Test Execution

```typescript
{
  // Reduce screenshots/videos for speed
  use: {
    trace: 'off',
    screenshot: 'off',
    video: 'off',
  },
  
  // Use more workers
  workers: 4,
  
  // Shorter timeout
  timeout: 15000,
}
```

### Monitor Performance

```typescript
{
  // Enable detailed logging
  reporter: [['verbose']],
}
```

---

## Security Configuration

### Disable HTTPS Validation (Dev Only)

```typescript
use: {
  ignoreHTTPSErrors: true,
}
```

### Set Authentication Headers

```typescript
use: {
  httpCredentials: {
    username: 'user',
    password: 'pass',
  },
}
```

---

## Troubleshooting Configuration

### Increase Timeouts

```typescript
{
  timeout: 60000,  // 60 seconds
  use: {
    navigationTimeout: 60000,
    actionTimeout: 30000,
  }
}
```

### Enable Debugging

```typescript
{
  use: {
    trace: 'on',
    screenshot: 'on',
    video: 'on',
  }
}
```

### Headless Disabled

```typescript
use: {
  headless: false,
}
```

Run with:

```bash
npx playwright test --headed
```

---

## Configuration Examples

### Example 1: Fast CI/CD Configuration

```typescript
export default defineConfig({
  retries: 0,
  workers: 4,
  timeout: 15000,
  use: {
    trace: 'off',
    screenshot: 'off',
    video: 'off',
  },
  reporter: ['junit'],
});
```

### Example 2: Comprehensive Local Development

```typescript
export default defineConfig({
  retries: 1,
  workers: 1,
  timeout: 30000,
  use: {
    trace: 'on-first-retry',
    screenshot: 'only-on-failure',
    video: 'retain-on-failure',
    headless: false,
  },
  reporter: ['html', 'list'],
});
```

### Example 3: Production Quality

```typescript
export default defineConfig({
  retries: 2,
  workers: 1,
  timeout: 30000,
  use: {
    trace: 'on',
    screenshot: 'on',
    video: 'on',
  },
  reporter: ['html', 'json', 'junit'],
});
```

---

## Reference

- [Playwright Config Docs](https://playwright.dev/docs/test-configuration)
- [Environment Variables](https://playwright.dev/docs/test-parameterize)
- [Reporters](https://playwright.dev/docs/test-reporters)
- [Projects](https://playwright.dev/docs/test-projects)

---

**Last Updated**: May 31, 2026
**Framework Version**: 1.0.0
