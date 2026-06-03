/**
 * AI Playwright Test Framework - Main Entry Point
 * 
 * This is the main entry point for the test framework providing:
 * - Test generation from page analysis
 * - Test execution
 * - Report generation
 * - Test data management
 */

import { generateScript } from "./generator/scriptGenerator";
import { generateTestCases } from "./generator/testCaseGenerator";
import { saveTests } from "./utils/testSaver";
import { readLoginTestData } from "./utils/testDataReader";
import { runTests, getTestResults, printTestSummary } from "./executor/testExecutor";
import { CONFIG } from "../config/constants";

/**
 * Main execution function that orchestrates the test framework
 */
async function main() {
  try {
    console.log('\n' + '='.repeat(60));
    console.log('🚀 AI Playwright Test Framework');
    console.log('='.repeat(60) + '\n');

    // Step 1: Load test data
    console.log('📋 Loading test data...');
    const testData = readLoginTestData();
    console.log(`✓ Loaded ${testData.length} test scenarios\n`);

    // Step 2: Generate test cases
    console.log('🔧 Generating test cases...');
    const tests = await generateTestCases(CONFIG.APP.LOGIN_PAGE_URL);
    console.log(`✓ Generated test cases\n`);

    // Step 3: Save test data
    console.log('💾 Saving test cases...');
    saveTests(tests, CONFIG.APP.LOGIN_PAGE_URL);
    console.log('✓ Test cases saved\n');

    // Step 4: Run tests
    console.log('🧪 Running tests...');
    console.log('    (This will take several minutes...)\n');
    await runTests();

    // Step 5: Print summary
    console.log('\n📊 Test Summary:');
    printTestSummary();

    // Step 6: Get detailed results
    const results = getTestResults();
    if (results) {
      console.log('✓ Full test results available in reports/');
    }

    console.log('✓ Test execution completed successfully!\n');
    console.log('📈 View HTML Report:');
    console.log('   npx playwright show-report reports/html\n');

  } catch (error) {
    console.error('❌ Error during execution:', error);
    process.exit(1);
  }
}

/**
 * Run only test generation
 */
export async function generateTests() {
  try {
    console.log('Generating test cases...');
    const tests = await generateTestCases(CONFIG.APP.LOGIN_PAGE_URL);
    saveTests(tests, CONFIG.APP.LOGIN_PAGE_URL);
    console.log('✓ Test generation completed');
    return tests;
  } catch (error) {
    console.error('Error generating tests:', error);
    throw error;
  }
}

/**
 * Run only test execution
 */
export async function executeTests() {
  try {
    console.log('Running tests...');
    await runTests();
    printTestSummary();
    console.log('✓ Test execution completed');
  } catch (error) {
    console.error('Error executing tests:', error);
    throw error;
  }
}

/**
 * Get test results and print summary
 */
export function getResults() {
  const results = getTestResults();
  printTestSummary();
  return results;
}

// Execute main function if this is the entry point
if (require.main === module) {
  main().catch(console.error);
}