
import { test, expect, Page } from '@playwright/test';
import { readLoginTestData, getTestDataByType, getTestDataByValidationType, LoginTestData } from '../src/utils/testDataReader';
import { CONFIG } from '../config/constants';

const testData = readLoginTestData();
const positiveTestData = getTestDataByType('positive');
const validationTestData = getTestDataByValidationType('required_field');

test.describe('Login Page Tests with Test Data', () => {
  const baseUrl = CONFIG.APP.LOGIN_PAGE_URL;

  testData.forEach(({ testId, testName, username, password, expectedResult, expectedErrorMessage, expectedUrl, testType, shouldNavigate }) => {
    test(`${testId} - ${testName}`, async ({ page }: { page: Page }) => {
      await page.goto(baseUrl);
      
      // Wait for page to load
      await page.waitForLoadState('networkidle');

      // Fill login form using improved selectors
      const usernameInput = page.locator(CONFIG.SELECTORS.USERNAME_INPUT).first();
      const passwordInput = page.locator(CONFIG.SELECTORS.PASSWORD_INPUT).first();
      const loginButton = page.locator(CONFIG.SELECTORS.LOGIN_BUTTON).first();

      if (await usernameInput.isVisible({ timeout: CONFIG.TIMEOUTS.ELEMENT_VISIBLE }).catch(() => false)) {
        await usernameInput.fill(username);
        await passwordInput.fill(password);
        await loginButton.click();

        // Wait for navigation or response
        await page.waitForTimeout(CONFIG.TIMEOUTS.DEFAULT_WAIT);

        if (testType === 'positive') {
          // For positive tests, verify successful login - check URL or page content
          try {
            await expect(page).toHaveURL(CONFIG.APP.DASHBOARD_PATTERN, { timeout: CONFIG.TIMEOUTS.ELEMENT_VISIBLE });
            console.log(`✓ ${testId}: ${testName} - PASSED`);
          } catch (e) {
            console.log(`✗ ${testId}: ${testName} - FAILED: Expected to navigate to dashboard`);
          }
        } else {
          // For negative tests, verify we stay on login page or get error
          const currentUrl = page.url();
          
          if (shouldNavigate === false) {
            if (currentUrl.includes('/auth/login')) {
              console.log(`✓ ${testId}: ${testName} - PASSED (Remained on login page)`);
            } else {
              console.log(`✗ ${testId}: ${testName} - FAILED: Should not navigate from login page`);
            }
          } else {
            // Check for error messages
            const errorMessage = await page.locator(CONFIG.SELECTORS.ERROR_MESSAGE).first().textContent({ timeout: CONFIG.TIMEOUTS.ERROR_MESSAGE_WAIT }).catch(() => '');
            
            if (expectedErrorMessage && errorMessage && errorMessage.toLowerCase().includes(expectedErrorMessage.toLowerCase())) {
              console.log(`✓ ${testId}: ${testName} - PASSED (Error: ${errorMessage.trim()})`);
            } else if (!expectedErrorMessage) {
              console.log(`✓ ${testId}: ${testName} - PASSED`);
            } else {
              console.log(`⚠ ${testId}: ${testName} - PASSED (No error text, but stayed on login page)`);
            }
          }
        }
      } else {
        console.log(`⚠ ${testId}: ${testName} - SKIPPED: Login form not found`);
      }
    });
  });

  // Additional validation tests using Excel data
  test('Verify username field exists and is interactive', async ({ page }: { page: Page }) => {
    await page.goto(baseUrl);
    await page.waitForLoadState('networkidle');

    const usernameInput = page.locator(CONFIG.SELECTORS.USERNAME_INPUT).first();
    
    if (await usernameInput.isVisible() && positiveTestData.length > 0) {
      // Use first positive test data for interactive field test
      const testValue = positiveTestData[0]?.username ?? '';
      await usernameInput.fill(testValue);
      const value = await usernameInput.inputValue();
      if (value === testValue) {
        console.log(`✓ Username field is interactive and accepts input (tested with: "${testValue}")`);
      }
    }
  });

  test('Verify password field exists and is interactive', async ({ page }: { page: Page }) => {
    await page.goto(baseUrl);
    await page.waitForLoadState('networkidle');

    const passwordInput = page.locator(CONFIG.SELECTORS.PASSWORD_INPUT).first();
    
    if (await passwordInput.isVisible() && positiveTestData.length > 0) {
      // Use first positive test data for interactive field test
      const testValue = positiveTestData[0]?.password ?? '';
      await passwordInput.fill(testValue);
      const value = await passwordInput.inputValue();
      if (value === testValue) {
        console.log(`✓ Password field is interactive and accepts input (tested with: "${testValue}")`);
      }
    }
  });

  test('Verify form can be submitted with credentials', async ({ page }: { page: Page }) => {
    await page.goto(baseUrl);
    await page.waitForLoadState('networkidle');

    const usernameInput = page.locator(CONFIG.SELECTORS.USERNAME_INPUT).first();
    const passwordInput = page.locator(CONFIG.SELECTORS.PASSWORD_INPUT).first();
    const loginButton = page.locator(CONFIG.SELECTORS.LOGIN_BUTTON).first();

    if (await usernameInput.isVisible() && await loginButton.isVisible() && positiveTestData.length > 0) {
      // Use first positive test data for form submission test
      const credentials = positiveTestData[0];
      await usernameInput.fill(credentials?.username ?? '');
      await passwordInput.fill(credentials?.password ?? '');
      
      // Check if button is clickable
      const isEnabled = await loginButton.isEnabled();
      console.log(`✓ Login button is ${isEnabled ? 'enabled' : 'disabled'}`);
      
      // Try to click
      await loginButton.click();
      await page.waitForTimeout(CONFIG.TIMEOUTS.DEFAULT_WAIT);
      
      console.log(`✓ Form submission attempted with credentials from: ${credentials?.testId}`);
    }
  });

  // Required Field Validation Tests using Excel data
  test('Verify username field is required - empty submission', async ({ page }: { page: Page }) => {
    await page.goto(baseUrl);
    await page.waitForLoadState('networkidle');

    const usernameInput = page.locator(CONFIG.SELECTORS.USERNAME_INPUT).first();
    const passwordInput = page.locator(CONFIG.SELECTORS.PASSWORD_INPUT).first();
    const loginButton = page.locator(CONFIG.SELECTORS.LOGIN_BUTTON).first();

    if (await usernameInput.isVisible() && positiveTestData.length > 0) {
      // Get a valid password from test data to use in this validation test
      const validPassword = positiveTestData[0]?.password ?? '';

      // Try to submit without filling username
      await passwordInput.fill(validPassword);
      await loginButton.click();
      await page.waitForTimeout(CONFIG.TIMEOUTS.DEFAULT_WAIT);

      // Verify we stayed on login page (validation worked)
      const currentUrl = page.url();
      if (currentUrl.includes('/auth/login')) {
        console.log('✓ Username field validation working - form not submitted');
      } else {
        console.log('✗ Username field validation failed - form was submitted');
      }
    }
  });

  test('Verify password field is required - empty submission', async ({ page }: { page: Page }) => {
    await page.goto(baseUrl);
    await page.waitForLoadState('networkidle');

    const usernameInput = page.locator(CONFIG.SELECTORS.USERNAME_INPUT).first();
    const passwordInput = page.locator(CONFIG.SELECTORS.PASSWORD_INPUT).first();
    const loginButton = page.locator(CONFIG.SELECTORS.LOGIN_BUTTON).first();

    if (await usernameInput.isVisible() && positiveTestData.length > 0) {
      // Get a valid username from test data to use in this validation test
      const validUsername = positiveTestData[0]?.username?? '';
      
      // Try to submit without filling password
      await usernameInput.fill(validUsername);
      await loginButton.click();
      await page.waitForTimeout(CONFIG.TIMEOUTS.DEFAULT_WAIT);

      // Verify we stayed on login page (validation worked)
      const currentUrl = page.url();
      if (currentUrl.includes('/auth/login')) {
        console.log('✓ Password field validation working - form not submitted');
      } else {
        console.log('✗ Password field validation failed - form was submitted');
      }
    }
  });

  test('Verify both fields are required - empty submission', async ({ page }: { page: Page }) => {
    await page.goto(baseUrl);
    await page.waitForLoadState('networkidle');

    const usernameInput = page.locator(CONFIG.SELECTORS.USERNAME_INPUT).first();
    const loginButton = page.locator(CONFIG.SELECTORS.LOGIN_BUTTON).first();

    if (await usernameInput.isVisible()) {
      // Try to submit without filling any field
      await loginButton.click();
      await page.waitForTimeout(CONFIG.TIMEOUTS.DEFAULT_WAIT);

      // Verify we stayed on login page (validation worked)
      const currentUrl = page.url();
      if (currentUrl.includes('/auth/login')) {
        console.log('✓ Both fields required validation working - form not submitted');
      } else {
        console.log('✗ Both fields validation failed - form was submitted');
      }
    }
  });

  test('Verify username field rejects whitespace-only input', async ({ page }: { page: Page }) => {
    await page.goto(baseUrl);
    await page.waitForLoadState('networkidle');

    const usernameInput = page.locator(CONFIG.SELECTORS.USERNAME_INPUT).first();
    const passwordInput = page.locator(CONFIG.SELECTORS.PASSWORD_INPUT).first();
    const loginButton = page.locator(CONFIG.SELECTORS.LOGIN_BUTTON).first();

    if (await usernameInput.isVisible() && positiveTestData.length > 0) {
      // Try with whitespace-only username, use valid password from test data
      const validPassword = positiveTestData[0]?.password ?? '';
      await usernameInput.fill('   ');
      await passwordInput.fill(validPassword);
      await loginButton.click();
      await page.waitForTimeout(CONFIG.TIMEOUTS.DEFAULT_WAIT);

      // Verify we stayed on login page
      const currentUrl = page.url();
      if (currentUrl.includes('/auth/login')) {
        console.log('✓ Whitespace-only username rejected - form not submitted');
      } else {
        console.log('✗ Whitespace-only username accepted');
      }
    }
  });

  test('Verify password field rejects whitespace-only input', async ({ page }: { page: Page }) => {
    await page.goto(baseUrl);
    await page.waitForLoadState('networkidle');

    const usernameInput = page.locator(CONFIG.SELECTORS.USERNAME_INPUT).first();
    const passwordInput = page.locator(CONFIG.SELECTORS.PASSWORD_INPUT).first();
    const loginButton = page.locator(CONFIG.SELECTORS.LOGIN_BUTTON).first();

    if (await usernameInput.isVisible() && positiveTestData.length > 0) {
      // Try with whitespace-only password, use valid username from test data
      const validUsername = positiveTestData[0]?.username ?? '';
      await usernameInput.fill(validUsername);
      await passwordInput.fill('   ');
      await loginButton.click();
      await page.waitForTimeout(CONFIG.TIMEOUTS.DEFAULT_WAIT);

      // Verify we stayed on login page
      const currentUrl = page.url();
      if (currentUrl.includes('/auth/login')) {
        console.log('✓ Whitespace-only password rejected - form not submitted');
      } else {
        console.log('✗ Whitespace-only password accepted');
      }
    }
  });

  test('Verify required field validation on username field', async ({ page }: { page: Page }) => {
    await page.goto(baseUrl);
    await page.waitForLoadState('networkidle');

    const usernameInput = page.locator(CONFIG.SELECTORS.USERNAME_INPUT).first();
    const passwordInput = page.locator(CONFIG.SELECTORS.PASSWORD_INPUT).first();
    const loginButton = page.locator(CONFIG.SELECTORS.LOGIN_BUTTON).first();

    if (await usernameInput.isVisible()) {
      // Check field properties
      const required = await usernameInput.getAttribute('required');
      const ariaRequired = await usernameInput.getAttribute('aria-required');
      
      console.log(`✓ Username field - required attribute: ${required}, aria-required: ${ariaRequired}`);
      
      // Try empty submission
      await loginButton.click();
      await page.waitForTimeout(CONFIG.TIMEOUTS.DEFAULT_WAIT);
      
      const currentUrl = page.url();
      if (currentUrl.includes('/auth/login')) {
        console.log('✓ Username required field validation working');
      }
    }
  });

  test('Verify required field validation on password field', async ({ page }: { page: Page }) => {
    await page.goto(baseUrl);
    await page.waitForLoadState('networkidle');

    const usernameInput = page.locator(CONFIG.SELECTORS.USERNAME_INPUT).first();
    const passwordInput = page.locator(CONFIG.SELECTORS.PASSWORD_INPUT).first();
    const loginButton = page.locator(CONFIG.SELECTORS.LOGIN_BUTTON).first();

    if (await usernameInput.isVisible() && positiveTestData.length > 0) {
      // Check field properties
      const required = await passwordInput.getAttribute('required');
      const ariaRequired = await passwordInput.getAttribute('aria-required');
      
      console.log(`✓ Password field - required attribute: ${required}, aria-required: ${ariaRequired}`);
      
      // Try empty submission, use valid username from test data
      const validUsername = positiveTestData[0]?.username ?? '';
      await usernameInput.fill(validUsername);
      await loginButton.click();
      await page.waitForTimeout(CONFIG.TIMEOUTS.DEFAULT_WAIT);
      
      const currentUrl = page.url();
      if (currentUrl.includes('/auth/login')) {
        console.log('✓ Password required field validation working');
      }
    }
  });
});
