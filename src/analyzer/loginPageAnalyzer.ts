import { chromium } from 'playwright';
import { CONFIG } from '../../config/constants';

async function analyzeLoginPageValidations() {
  const browser = await chromium.launch();
  const page = await browser.newPage();
  
  try {
    console.log('📍 Navigating to login page...');
    await page.goto(CONFIG.APP.LOGIN_PAGE_URL);
    await page.waitForLoadState('networkidle');

    console.log('\n📋 Page Analysis Report:');
    console.log('=' .repeat(60));

    // Get all input fields
    const inputs = await page.locator(CONFIG.SELECTORS.FORM_FIELDS).all();
    console.log(`\n✓ Found ${inputs.length} input fields:`);
    for (let i = 0; i < inputs.length; i++) {
      const input = inputs[i]!;
      const type = await input.getAttribute('type');
      const name = await input.getAttribute('name');
      const placeholder = await input.getAttribute('placeholder');
      const required = await input.getAttribute('required');
      console.log(`  ${i + 1}. Type: ${type}, Name: ${name}, Placeholder: ${placeholder}, Required: ${required}`);
    }

    // Get all buttons
    const buttons = await page.locator(CONFIG.SELECTORS.BUTTONS).all();
    console.log(`\n✓ Found ${buttons.length} buttons:`);
    for (let i = 0; i < buttons.length; i++) {
      const button = buttons[i]!;
      const text = await button.textContent();
      console.log(`  ${i + 1}. ${text?.trim()}`);
    }

    // Test empty form submission
    console.log('\n✓ Testing empty form submission:');
    const loginBtn = page.locator(CONFIG.SELECTORS.LOGIN_BUTTON).first();
    if (await loginBtn.isVisible()) {
      await loginBtn.click();
      await page.waitForTimeout(CONFIG.TIMEOUTS.DEFAULT_WAIT);
      
      const errors = await page.locator('[role="alert"], .error, .error-message, .validation-error').all();
      console.log(`  - Errors found: ${errors.length}`);
      
      for (let error of errors) {
        const text = await error.textContent();
        console.log(`    • ${text?.trim()}`);
      }

      // Check for inline validation messages
      const labels = await page.locator(CONFIG.SELECTORS.LABELS).all();
      console.log(`  - Labels found: ${labels.length}`);
      for (let label of labels) {
        const text = await label.textContent();
        console.log(`    • ${text?.trim()}`);
      }
    }

    // Reload page for next test
    await page.reload();
    await page.waitForLoadState('networkidle');

    // Test with only username filled
    console.log('\n✓ Testing with only username filled:');
    const usernameInput = page.locator(CONFIG.SELECTORS.USERNAME_INPUT).first();
    const passwordInput = page.locator(CONFIG.SELECTORS.PASSWORD_INPUT).first();
    
    if (await usernameInput.isVisible()) {
      await usernameInput.fill('Admin');
      await page.waitForTimeout(500);
      
      // Check for real-time validation
      const realtimeErrors = await page.locator('[role="alert"], .error').all();
      console.log(`  - Real-time validation errors: ${realtimeErrors.length}`);
      
      const loginBtn2 = page.locator(CONFIG.SELECTORS.LOGIN_BUTTON).first();
      await loginBtn2.click();
      await page.waitForTimeout(CONFIG.TIMEOUTS.DEFAULT_WAIT);
      
      const errors = await page.locator('[role="alert"], .error, .error-message').all();
      console.log(`  - Errors after login click: ${errors.length}`);
      for (let error of errors) {
        const text = await error.textContent();
        console.log(`    • ${text?.trim()}`);
      }
    }

    console.log('\n' + '=' .repeat(60));
    console.log('✓ Analysis complete!');

  } catch (error) {
    console.error('Error during analysis:', error);
  } finally {
    await browser.close();
  }
}

analyzeLoginPageValidations().catch(console.error);
