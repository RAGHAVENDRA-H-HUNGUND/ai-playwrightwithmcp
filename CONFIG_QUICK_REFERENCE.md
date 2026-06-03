# Configuration Quick Reference

## Import Configuration
```typescript
import { CONFIG } from '../../config/constants';
```

## Common Usage Patterns

### URLs
```typescript
// Login page URL
CONFIG.APP.LOGIN_PAGE_URL

// Base URL
CONFIG.APP.BASE_URL

// Dashboard pattern for verification
CONFIG.APP.DASHBOARD_PATTERN
```

### Selectors
```typescript
// Form inputs
CONFIG.SELECTORS.USERNAME_INPUT        // 'input[name="username"]'
CONFIG.SELECTORS.PASSWORD_INPUT        // 'input[name="password"]'
CONFIG.SELECTORS.CSRF_TOKEN_INPUT      // 'input[name="_token"]'

// Buttons and controls
CONFIG.SELECTORS.LOGIN_BUTTON          // 'button:has-text("Login")'

// Messages
CONFIG.SELECTORS.ERROR_MESSAGE         // Error/alert selectors
CONFIG.SELECTORS.FORM_FIELDS           // All form input fields
CONFIG.SELECTORS.BUTTONS               // All buttons
CONFIG.SELECTORS.LABELS                // All labels
```

### Timeouts
```typescript
CONFIG.TIMEOUTS.PAGE_LOAD              // 5000ms
CONFIG.TIMEOUTS.NETWORK_IDLE           // 10000ms
CONFIG.TIMEOUTS.DEFAULT_WAIT           // 2000ms
CONFIG.TIMEOUTS.ELEMENT_VISIBLE        // 5000ms
CONFIG.TIMEOUTS.ERROR_MESSAGE_WAIT     // 2000ms
CONFIG.TIMEOUTS.TEST_TIMEOUT           // 30000ms
```

### Credentials
```typescript
// Valid test user
CONFIG.CREDENTIALS.VALID_USER.username      // 'Admin'
CONFIG.CREDENTIALS.VALID_USER.password      // 'admin123'

// Invalid user for negative tests
CONFIG.CREDENTIALS.INVALID_USER.username    // 'InvalidUser'
CONFIG.CREDENTIALS.INVALID_USER.password    // 'wrongpassword'
```

### File Paths
```typescript
// Test data
CONFIG.DATA.LOGIN_TEST_DATA_FILE       // 'data/login_test_data.json'
CONFIG.DATA.EXCEL_TEST_DATA_FILE       // 'data/login_test_data.xlsx'

// Reports
CONFIG.REPORT.HTML_REPORT_FOLDER       // 'reports/html'
CONFIG.REPORT.JSON_REPORT_FILE         // 'reports/json/results.json'
CONFIG.REPORT.JUNIT_REPORT_FILE        // 'reports/junit/results.xml'
```

### Test Configuration
```typescript
CONFIG.TEST.WORKERS                    // 1
CONFIG.TEST.SCREENSHOT_ON_FAILURE      // true
CONFIG.TEST.VIDEO_ON_FAILURE           // true
CONFIG.TEST.BROWSER                    // 'chromium'
CONFIG.TEST.VIEWPORT.WIDTH             // 1280
CONFIG.TEST.VIEWPORT.HEIGHT            // 720
```

### API Configuration
```typescript
CONFIG.API.OPENAI_ENDPOINT             // 'https://api.openai.com/v1/chat/completions'
CONFIG.API.AI_MODEL                    // 'gpt-3.5-turbo'
```

---

## Examples in Tests

### Example 1: Login Test
```typescript
import { CONFIG } from '../config/constants';

test('Login with valid credentials', async ({ page }) => {
  await page.goto(CONFIG.APP.LOGIN_PAGE_URL);
  
  const usernameInput = page.locator(CONFIG.SELECTORS.USERNAME_INPUT).first();
  const passwordInput = page.locator(CONFIG.SELECTORS.PASSWORD_INPUT).first();
  const loginButton = page.locator(CONFIG.SELECTORS.LOGIN_BUTTON).first();
  
  await usernameInput.fill(CONFIG.CREDENTIALS.VALID_USER.username);
  await passwordInput.fill(CONFIG.CREDENTIALS.VALID_USER.password);
  await loginButton.click();
  
  await page.waitForTimeout(CONFIG.TIMEOUTS.DEFAULT_WAIT);
  await expect(page).toHaveURL(CONFIG.APP.DASHBOARD_PATTERN);
});
```

### Example 2: Error Message Check
```typescript
import { CONFIG } from '../config/constants';

test('Check error message', async ({ page }) => {
  const errorMessage = page.locator(CONFIG.SELECTORS.ERROR_MESSAGE).first();
  const text = await errorMessage.textContent({ timeout: CONFIG.TIMEOUTS.ERROR_MESSAGE_WAIT });
  
  expect(text).toContain(CONFIG.MESSAGES.INVALID_CREDENTIALS);
});
```

### Example 3: Page Analysis
```typescript
import { CONFIG } from '../../config/constants';

async function analyzeLoginPage() {
  const inputs = await page.locator(CONFIG.SELECTORS.FORM_FIELDS).all();
  const buttons = await page.locator(CONFIG.SELECTORS.BUTTONS).all();
  
  console.log(`Found ${inputs.length} input fields`);
  console.log(`Found ${buttons.length} buttons`);
}
```

### Example 4: Report Location
```typescript
import { CONFIG } from './config/constants';
import path from 'path';

const reportPath = path.join(process.cwd(), CONFIG.REPORT.HTML_REPORT_FOLDER);
console.log(`HTML report available at: ${reportPath}`);
```

---

## Changing Configuration

### Change Login URL
**File**: `config/constants.ts`
```typescript
LOGIN_PAGE_URL: 'https://new-app.com/login'
```

### Change Username Selector
**File**: `config/constants.ts`
```typescript
USERNAME_INPUT: 'input[data-testid="username"]'
```

### Change Timeout
**File**: `config/constants.ts`
```typescript
DEFAULT_WAIT: 3000  // increased from 2000
```

### Change Test Credentials
**File**: `config/constants.ts`
```typescript
VALID_USER: {
  username: 'NewTestUser',
  password: 'NewPassword123',
}
```

---

## Accessing Configuration in Different File Types

### From Test File
```typescript
// tests/mytest.spec.ts
import { CONFIG } from '../config/constants';
```

### From Utility File
```typescript
// src/utils/myutil.ts
import { CONFIG } from '../../config/constants';
```

### From Analyzer File
```typescript
// src/analyzer/myanalyzer.ts
import { CONFIG } from '../../config/constants';
```

### From Configuration
```typescript
// playwright.config.ts
import { CONFIG } from './config/constants';
```

---

## Available Configuration Sections

| Section | Key | Example Value |
|---------|-----|---|
| APP | LOGIN_PAGE_URL | `https://opensource-demo.orangehrmlive.com/...` |
| API | OPENAI_ENDPOINT | `https://api.openai.com/v1/chat/completions` |
| SELECTORS | USERNAME_INPUT | `input[name="username"]` |
| TIMEOUTS | DEFAULT_WAIT | `2000` |
| TEST | WORKERS | `1` |
| DATA | LOGIN_TEST_DATA_FILE | `data/login_test_data.json` |
| REPORT | HTML_REPORT_FOLDER | `reports/html` |
| MESSAGES | INVALID_CREDENTIALS | `Invalid credentials` |
| CREDENTIALS | VALID_USER | `{username: 'Admin', ...}` |

---

## Tips & Best Practices

1. **Always use CONFIG for values**
   - Don't hardcode URLs, selectors, or timeouts
   - Use `CONFIG.APP.LOGIN_PAGE_URL` instead of string

2. **Import at top of file**
   ```typescript
   import { CONFIG } from '../../config/constants';
   ```

3. **Use correct path levels**
   - From tests: `../config/constants`
   - From src utilities: `../../config/constants`

4. **Access nested values**
   ```typescript
   CONFIG.TEST.VIEWPORT.WIDTH    // For nested objects
   ```

5. **Environment-specific values**
   - Currently single config for all environments
   - Can be extended for dev/staging/prod

---

## Configuration Structure

```
CONFIG
├── APP
│   ├── BASE_URL
│   ├── LOGIN_PAGE_URL
│   └── DASHBOARD_PATTERN
├── API
│   ├── OPENAI_ENDPOINT
│   └── AI_MODEL
├── SELECTORS
│   ├── USERNAME_INPUT
│   ├── PASSWORD_INPUT
│   ├── LOGIN_BUTTON
│   ├── ERROR_MESSAGE
│   ├── FORM_FIELDS
│   ├── BUTTONS
│   └── LABELS
├── TIMEOUTS
│   ├── PAGE_LOAD
│   ├── NETWORK_IDLE
│   ├── DEFAULT_WAIT
│   ├── ELEMENT_VISIBLE
│   ├── ERROR_MESSAGE_WAIT
│   └── TEST_TIMEOUT
├── TEST
│   ├── WORKERS
│   ├── SCREENSHOT_ON_FAILURE
│   ├── VIDEO_ON_FAILURE
│   ├── BROWSER
│   └── VIEWPORT
├── DATA
│   ├── TEST_DATA_FILE
│   ├── EXCEL_TEST_DATA_FILE
│   └── LOGIN_TEST_DATA_FILE
├── REPORT
│   ├── HTML_REPORT_FOLDER
│   ├── JSON_REPORT_FILE
│   ├── JUNIT_REPORT_FILE
│   ├── DOM_REPORT_FOLDER
│   └── TEST_REPORT_FOLDER
├── MESSAGES
│   ├── INVALID_CREDENTIALS
│   ├── REQUIRED_FIELD
│   └── FIELD_REQUIRED
└── CREDENTIALS
    ├── VALID_USER
    └── INVALID_USER
```

---

## Need to Change Something?

Find the configuration value in `config/constants.ts` and update it there. The change will be reflected everywhere the configuration is used.

**Example Update Process**:
1. Open `config/constants.ts`
2. Find the value you want to change (e.g., `LOGIN_PAGE_URL`)
3. Update the value
4. Save the file
5. Tests automatically use the new value

---

**Last Updated**: June 1, 2026
