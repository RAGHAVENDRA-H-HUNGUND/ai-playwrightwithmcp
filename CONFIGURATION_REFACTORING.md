# Configuration & Constants Management Guide

## Overview

This document describes how configuration and constants are managed in the AI Playwright Test Framework. All hardcoded values like URLs, selectors, and timeouts have been extracted into a centralized configuration file.

---

## File Structure

```
config/
├── constants.ts          # Centralized constants and configuration
└── config.ts            # Environment configuration (API keys, etc.)
```

---

## Configuration Sections

### 1. Application URLs (`APP_CONFIG`)

**File:** `config/constants.ts`

```typescript
export const APP_CONFIG = {
  BASE_URL: 'https://opensource-demo.orangehrmlive.com',
  LOGIN_PAGE_URL: 'https://opensource-demo.orangehrmlive.com/web/index.php/auth/login',
  DASHBOARD_PATTERN: /dashboard|home/,
};
```

**Usage in Tests:**
```typescript
import { CONFIG } from '../config/constants';

// Use instead of hardcoded URL
await page.goto(CONFIG.APP.LOGIN_PAGE_URL);
await expect(page).toHaveURL(CONFIG.APP.DASHBOARD_PATTERN);
```

**Files Using This:**
- `tests/login.spec.ts`
- `src/analyzer/loginPageAnalyzer.ts`
- `src/index.ts`

---

### 2. API Endpoints (`API_CONFIG`)

**File:** `config/constants.ts`

```typescript
export const API_CONFIG = {
  OPENAI_ENDPOINT: 'https://api.openai.com/v1/chat/completions',
  AI_MODEL: 'gpt-3.5-turbo',
};
```

**Usage in Code:**
```typescript
import { CONFIG } from '../../config/constants';

// API calls
const response = await axios.post(CONFIG.API.OPENAI_ENDPOINT, {
  model: CONFIG.API.AI_MODEL,
  messages: [...],
});
```

**Files Using This:**
- `src/ai/aiClient.ts`
- `src/engine/aiEngine.ts`

---

### 3. Page Selectors (`SELECTORS`)

**File:** `config/constants.ts`

```typescript
export const SELECTORS = {
  USERNAME_INPUT: 'input[name="username"]',
  PASSWORD_INPUT: 'input[name="password"]',
  CSRF_TOKEN_INPUT: 'input[name="_token"]',
  LOGIN_BUTTON: 'button:has-text("Login")',
  ERROR_MESSAGE: '[class*="error"], [class*="alert"], span:has-text("Invalid"), div:has-text("Invalid credentials")',
  FORM_FIELDS: 'input[type="text"], input[type="password"]',
  BUTTONS: 'button',
  LABELS: 'label',
};
```

**Usage in Tests:**
```typescript
import { CONFIG } from '../config/constants';

// Instead of hardcoded selectors
const usernameInput = page.locator(CONFIG.SELECTORS.USERNAME_INPUT).first();
const loginButton = page.locator(CONFIG.SELECTORS.LOGIN_BUTTON).first();
const errorMessage = page.locator(CONFIG.SELECTORS.ERROR_MESSAGE).first();
```

**Files Using This:**
- `tests/login.spec.ts`
- `src/analyzer/loginPageAnalyzer.ts`

**File:** `config/constants.ts`

```typescript
export const TIMEOUTS = {
  PAGE_LOAD: 5000,
  NETWORK_IDLE: 10000,
  DEFAULT_WAIT: 2000,
  ELEMENT_VISIBLE: 5000,
  ERROR_MESSAGE_WAIT: 2000,
  TEST_TIMEOUT: 30000,
};
```

**Usage in Tests:**
```typescript
import { CONFIG } from '../config/constants';

// Wait for element visibility
await usernameInput.isVisible({ timeout: CONFIG.TIMEOUTS.ELEMENT_VISIBLE });

// Wait for timeout
await page.waitForTimeout(CONFIG.TIMEOUTS.DEFAULT_WAIT);

// Test timeout configuration is applied in playwright.config.ts
```

**Files Using This:**
- `tests/login.spec.ts`
- `src/analyzer/loginPageAnalyzer.ts`
- `playwright.config.ts`

---

### 5. Test Configuration (`TEST_CONFIG`)

**File:** `config/constants.ts`

```typescript
export const TEST_CONFIG = {
  WORKERS: 1,
  SCREENSHOT_ON_FAILURE: true,
  VIDEO_ON_FAILURE: true,
  BROWSER: 'chromium',
  VIEWPORT: {
    WIDTH: 1280,
    HEIGHT: 720,
  },
};
```

**Usage in Playwright Config:**
```typescript
import { CONFIG } from './config/constants';

export default defineConfig({
  workers: CONFIG.TEST.WORKERS,
  timeout: CONFIG.TIMEOUTS.TEST_TIMEOUT,
  use: {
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
```

**File Using This:**
- `playwright.config.ts`

---

### 6. Test Data Configuration (`DATA_CONFIG`)

**File:** `config/constants.ts`

```typescript
export const DATA_CONFIG = {
  TEST_DATA_FILE: 'data/login_test_data.json',
  EXCEL_TEST_DATA_FILE: 'data/login_test_data.xlsx',
  LOGIN_TEST_DATA_FILE: 'data/login_test_data.json',
};
```

**Usage in Utilities:**
```typescript
import { CONFIG } from '../../config/constants';

// Test data reader
export function readLoginTestData(): LoginTestData[] {
  const dataPath = path.join(process.cwd(), CONFIG.DATA.LOGIN_TEST_DATA_FILE);
  // ...
}

// Excel test data generator
export function readExcelTestData(filePath?: string): ExcelTestData[] {
  const file = filePath || path.join(process.cwd(), CONFIG.DATA.EXCEL_TEST_DATA_FILE);
  // ...
}
```

**Files Using This:**
- `src/utils/testDataReader.ts`
- `src/utils/excelTestDataGenerator.ts`

---

### 7. Report Configuration (`REPORT_CONFIG`)

**File:** `config/constants.ts`

```typescript
export const REPORT_CONFIG = {
  HTML_REPORT_FOLDER: 'reports/html',
  JSON_REPORT_FILE: 'reports/json/results.json',
  JUNIT_REPORT_FILE: 'reports/junit/results.xml',
  DOM_REPORT_FOLDER: 'reports/dom',
  TEST_REPORT_FOLDER: 'reports/tests',
};
```

**Usage in Playwright Config:**
```typescript
import { CONFIG } from './config/constants';

export default defineConfig({
  reporter: [
    ['html', { outputFolder: CONFIG.REPORT.HTML_REPORT_FOLDER }],
    ['json', { outputFile: CONFIG.REPORT.JSON_REPORT_FILE }],
    ['junit', { outputFile: CONFIG.REPORT.JUNIT_REPORT_FILE }],
    ['list']
  ],
});
```

**File Using This:**
- `playwright.config.ts`

---

### 8. Validation Messages (`VALIDATION_MESSAGES`)

**File:** `config/constants.ts`

```typescript
export const VALIDATION_MESSAGES = {
  INVALID_CREDENTIALS: 'Invalid credentials',
  REQUIRED_FIELD: 'Required',
  FIELD_REQUIRED: 'This field is required',
};
```

---

### 9. Test Credentials (`TEST_CREDENTIALS`)

**File:** `config/constants.ts`

```typescript
export const TEST_CREDENTIALS = {
  VALID_USER: {
    username: 'Admin',
    password: 'admin123',
  },
  INVALID_USER: {
    username: 'InvalidUser',
    password: 'wrongpassword',
  },
};
```

**Usage in Tests:**
```typescript
import { CONFIG } from '../config/constants';

// Instead of hardcoded credentials
await usernameInput.fill(CONFIG.CREDENTIALS.VALID_USER.username);
await passwordInput.fill(CONFIG.CREDENTIALS.VALID_USER.password);
```

**Files Using This:**
- `tests/login.spec.ts`

### Test Files
- ✓ `tests/login.spec.ts`
  - All URLs replaced with `CONFIG.APP.LOGIN_PAGE_URL`
  - All selectors replaced with `CONFIG.SELECTORS.*`
  - All timeouts replaced with `CONFIG.TIMEOUTS.*`
  - Test credentials replaced with `CONFIG.CREDENTIALS.*`

### Analyzer Files
- ✓ `src/analyzer/loginPageAnalyzer.ts`
  - URLs replaced with `CONFIG.APP.LOGIN_PAGE_URL`
  - Selectors replaced with `CONFIG.SELECTORS.*`
  - Timeouts replaced with `CONFIG.TIMEOUTS.*`

### API Files
- ✓ `src/ai/aiClient.ts`
  - API endpoint replaced with `CONFIG.API.OPENAI_ENDPOINT`
  - Model replaced with `CONFIG.API.AI_MODEL`

- ✓ `src/engine/aiEngine.ts`
  - API endpoint replaced with `CONFIG.API.OPENAI_ENDPOINT`
  - Model replaced with `CONFIG.API.AI_MODEL`

### Utility Files
- ✓ `src/utils/testDataReader.ts`
  - File path replaced with `CONFIG.DATA.LOGIN_TEST_DATA_FILE`

- ✓ `src/utils/excelTestDataGenerator.ts`
  - File path replaced with `CONFIG.DATA.EXCEL_TEST_DATA_FILE`

### Configuration Files
- ✓ `playwright.config.ts`
  - Base URL replaced with `CONFIG.APP.BASE_URL`
  - Report folders replaced with `CONFIG.REPORT.*`
  - Timeouts replaced with `CONFIG.TIMEOUTS.TEST_TIMEOUT`
  - Test settings replaced with `CONFIG.TEST.*`

- ✓ `src/index.ts`
  - Removed hardcoded `LOGIN_PAGE_URL` constant

---

## Benefits of This Approach

1. **Centralized Management**: All constants in one file
2. **Easy to Update**: Change a URL once, affects entire framework
3. **Environment-Specific**: Can easily switch between environments
4. **Reusability**: Configuration can be used across multiple files
5. **Maintainability**: Clear organization and easy to find values
6. **Scalability**: Easy to add new configuration sections
7. **Type Safety**: TypeScript interfaces for configuration structure
8. **Single Source of Truth**: No duplicate hardcoded values

---

## How to Add New Configuration

### Step 1: Add to `config/constants.ts`

```typescript
export const NEW_CONFIG = {
  SETTING_1: 'value1',
  SETTING_2: 'value2',
};

export const CONFIG = {
  // ... existing config
  NEW: NEW_CONFIG,
};
```

### Step 2: Import and Use

```typescript
import { CONFIG } from '../../config/constants';

// Use the new config
const value = CONFIG.NEW.SETTING_1;
```

---

## Testing Configuration Changes

When updating configuration:

1. **Compile TypeScript**:
   ```bash
   npx tsc --noEmit
   ```

2. **Run Tests**:
   ```bash
   npm test
   ```

3. **Verify Reports**:
   - Check `reports/html/index.html` for visual report
   - Verify all URLs and selectors are correct

---

## Common Configuration Changes

### Changing Test URL
**File**: `config/constants.ts`
```typescript
LOGIN_PAGE_URL: 'https://new-test-url.com/login'
```

### Changing Selectors
**File**: `config/constants.ts`
```typescript
USERNAME_INPUT: 'input[data-testid="username"]'
LOGIN_BUTTON: 'button[type="submit"]'
```

### Changing Timeouts
**File**: `config/constants.ts`
```typescript
DEFAULT_WAIT: 3000  // Increase from 2000
ELEMENT_VISIBLE: 7000  // Increase from 5000
```

### Changing Test Credentials
**File**: `config/constants.ts`
```typescript
VALID_USER: {
  username: 'NewUser',
  password: 'NewPassword123',
}
```

---

## File Import Pattern

**Correct Pattern**:
```typescript
import { CONFIG } from '../../config/constants';
// or for relative paths
import { CONFIG } from '../config/constants';
```

**Adjust path based on file location**:
- From `src/utils/`: `import { CONFIG } from '../../config/constants';`
- From `src/analyzer/`: `import { CONFIG } from '../../config/constants';`
- From `tests/`: `import { CONFIG } from '../config/constants';`
- From `src/index.ts`: `import { CONFIG } from '../config/constants';`

---

## Next Steps

To further improve configuration management:

1. **Environment-Specific Config**: Create separate configs for dev, staging, production
2. **Config Validation**: Add schema validation for configuration
3. **Config Loading**: Load configuration from environment variables or config files
4. **Dynamic Configuration**: Allow runtime configuration updates

---

**Last Updated**: June 1, 2026  
**Framework Version**: 1.0.0
