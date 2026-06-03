/**
 * Centralized Configuration File
 * Contains all URLs, selectors, timeouts, and other constants
 */

// ============================================================
// APPLICATION URLs
// ============================================================
export const APP_CONFIG = {
  // Base URL for OrangeHRM application
  BASE_URL: 'https://opensource-demo.orangehrmlive.com',
  
  // Login page URL
  LOGIN_PAGE_URL: 'https://opensource-demo.orangehrmlive.com/web/index.php/auth/login',
  
  // Dashboard/Home page pattern (for verification after login)
  DASHBOARD_PATTERN: /dashboard|home/,
};

// ============================================================
// API ENDPOINTS
// ============================================================
export const API_CONFIG = {
  // OpenAI API endpoint for AI-powered test generation
  OPENAI_ENDPOINT: 'https://api.openai.com/v1/chat/completions',
  
  // OpenAI model for test generation
  AI_MODEL: 'gpt-3.5-turbo',
};

// ============================================================
// PAGE SELECTORS
// ============================================================
export const SELECTORS = {
  // Login form inputs
  USERNAME_INPUT: 'input[name="username"]',
  PASSWORD_INPUT: 'input[name="password"]',
  CSRF_TOKEN_INPUT: 'input[name="_token"]',
  
  // Login button
  LOGIN_BUTTON: 'button:has-text("Login")',
  
  // Error and validation messages
  ERROR_MESSAGE: '[class*="error"], [class*="alert"], span:has-text("Invalid"), div:has-text("Invalid credentials")',
  
  // Form elements
  FORM_FIELDS: 'input[type="text"], input[type="password"]',
  BUTTONS: 'button',
  LABELS: 'label',
};

// ============================================================
// TEST TIMEOUTS (in milliseconds)
// ============================================================
export const TIMEOUTS = {
  // Page load timeout
  PAGE_LOAD: 5000,
  
  // Network idle timeout
  NETWORK_IDLE: 10000,
  
  // General wait timeout
  DEFAULT_WAIT: 2000,
  
  // Element visibility timeout
  ELEMENT_VISIBLE: 5000,
  
  // Error message timeout
  ERROR_MESSAGE_WAIT: 2000,
  
  // Playwright test timeout (30 seconds)
  TEST_TIMEOUT: 30000,
};

// ============================================================
// TEST CONFIGURATION
// ============================================================
export const TEST_CONFIG = {
  // Number of workers for parallel execution
  WORKERS: 1,
  
  // Enable screenshots on failure
  SCREENSHOT_ON_FAILURE: true,
  
  // Enable video recording on failure
  VIDEO_ON_FAILURE: true,
  
  // Browser to test
  BROWSER: 'chromium',
  
  // Viewport size
  VIEWPORT: {
    WIDTH: 1280,
    HEIGHT: 720,
  },
};

// ============================================================
// TEST DATA CONFIGURATION
// ============================================================
export const DATA_CONFIG = {
  // Test data file path
  TEST_DATA_FILE: 'data/login_test_data.json',
  
  // Excel test data file path
  EXCEL_TEST_DATA_FILE: 'data/login_test_data.xlsx',
  
  // Login test data file path
  LOGIN_TEST_DATA_FILE: 'data/login_test_data.json',
};

// ============================================================
// REPORT CONFIGURATION
// ============================================================
export const REPORT_CONFIG = {
  // HTML report folder
  HTML_REPORT_FOLDER: 'reports/html',
  
  // JSON report file
  JSON_REPORT_FILE: 'reports/json/results.json',
  
  // JUnit report file
  JUNIT_REPORT_FILE: 'reports/junit/results.xml',
  
  // DOM report folder
  DOM_REPORT_FOLDER: 'reports/dom',
  
  // Test report folder
  TEST_REPORT_FOLDER: 'reports/tests',
};

// ============================================================
// VALIDATION MESSAGES
// ============================================================
export const VALIDATION_MESSAGES = {
  // Common error messages
  INVALID_CREDENTIALS: 'Invalid credentials',
  REQUIRED_FIELD: 'Required',
  FIELD_REQUIRED: 'This field is required',
};

// ============================================================
// TEST CREDENTIALS (for testing purposes only)
// ============================================================
export const TEST_CREDENTIALS = {
  // Valid test user
  VALID_USER: {
    username: 'Admin',
    password: 'admin123',
  },
  
  // Invalid user for negative testing
  INVALID_USER: {
    username: 'InvalidUser',
    password: 'wrongpassword',
  },
};

// ============================================================
// EXPORT COMBINED CONFIG
// ============================================================
export const CONFIG = {
  APP: APP_CONFIG,
  API: API_CONFIG,
  SELECTORS,
  TIMEOUTS,
  TEST: TEST_CONFIG,
  DATA: DATA_CONFIG,
  REPORT: REPORT_CONFIG,
  MESSAGES: VALIDATION_MESSAGES,
  CREDENTIALS: TEST_CREDENTIALS,
};

export default CONFIG;
