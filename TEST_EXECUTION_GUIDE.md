# Test Execution Guide

## Overview

This guide provides comprehensive instructions for executing tests using the AI Playwright Test Framework.

## Table of Contents

1. [Quick Start](#quick-start)
2. [Test Execution Methods](#test-execution-methods)
3. [Test Data](#test-data)
4. [Results and Reports](#results-and-reports)
5. [Troubleshooting](#troubleshooting)
6. [Advanced Usage](#advanced-usage)

---

## Quick Start

### Prerequisites

```bash
# Node.js 16+ and npm required
node --version
npm --version
```

### Installation

```bash
# Install dependencies
npm install

# Install Playwright browsers
npx playwright install
```

### Run Tests

```bash
# Run all tests
npm test

# View results in HTML
npx playwright show-report reports/html
```

---

## Test Execution Methods

### Method 1: NPM Scripts

```bash
# Run all tests
npm test

# Run tests in debug mode
npm run test:debug

# Run tests and show HTML report
npm run test:report
```

### Method 2: Direct Playwright Command

```bash
# Run with specific config
npx playwright test

# Run specific test file
npx playwright test tests/login.spec.ts

# Run tests in specific browser
npx playwright test --project=chromium

# Run tests in headed mode (show browser)
npx playwright test --headed

# Run tests with debug UI
npx playwright test --debug

# Run specific test by name
npx playwright test -g "LOGIN_001"
```

### Method 3: TypeScript Execution

```bash
# Run framework entry point
npx ts-node src/index.ts

# Run just test executor
npx ts-node src/executor/testExecutor.ts

# Run page analyzer
npx ts-node src/analyzer/loginPageAnalyzer.ts
```

---

## Test Data

### Test Data Location

File: `data/login_test_data.json`

### Current Test Data

The framework includes 10 predefined test scenarios:

| Test ID | Scenario | Type | Status |
|---------|----------|------|--------|
| LOGIN_001 | Valid credentials | Positive | ✓ Pass |
| LOGIN_002 | Invalid username | Negative | ✓ Pass |
| LOGIN_003 | Invalid password | Negative | ✓ Pass |
| LOGIN_004 | Empty username | Negative | ✓ Pass |
| LOGIN_005 | Empty password | Negative | ✓ Pass |
| LOGIN_006 | Both fields empty | Negative | ✓ Pass |
| LOGIN_007 | Special characters | Negative | ✓ Pass |
| LOGIN_008 | Whitespace in username | Negative | ✓ Pass |
| LOGIN_009 | SQL injection attempt | Negative | ✓ Pass |
| LOGIN_010 | Very long username | Negative | ✓ Pass |

### Adding New Test Data

1. Open `data/login_test_data.json`
2. Add new test object:

```json
{
  "testId": "LOGIN_011",
  "testName": "Your test name",
  "username": "test_user",
  "password": "test_pass",
  "expectedResult": "Expected outcome",
  "expectedErrorMessage": "Error if negative",
  "testType": "positive",
  "shouldNavigate": true
}
```

3. Save file
4. Run tests: `npm test`

---

## Results and Reports

### Generated Reports

After test execution, reports are generated in:

```
reports/
├── html/                 # Interactive HTML report
│   └── index.html       # Open in browser
├── json/                # Machine-readable results
│   └── results.json     # For CI/CD integration
└── junit/               # Standard XML format
    └── results.xml      # For Jenkins/GitHub Actions
```

### View Reports

```bash
# View HTML report (interactive)
npx playwright show-report reports/html

# View JSON results
cat reports/json/results.json

# View JUnit results
cat reports/junit/results.xml
```

### Report Contents

**HTML Report** includes:
- Test summary
- Pass/fail status
- Execution time
- Screenshots on failure
- Video recordings
- Detailed logs

**JSON Report** includes:
- Test metadata
- Status and timing
- Error details
- Full logs

---

## Troubleshooting

### Tests Not Running

**Issue**: Command not found

```bash
# Solution 1: Install dependencies
npm install

# Solution 2: Install Playwright
npx playwright install

# Solution 3: Clear cache
rm -rf node_modules
npm install
```

### Page Not Loading

**Issue**: Navigation timeout

```bash
# Check network connectivity
ping opensource-demo.orangehrmlive.com

# Check config timeout settings
# Edit playwright.config.ts - increase timeout value

# Run with extended timeout
npx playwright test --workers=1
```

### Flaky Tests

**Issue**: Tests sometimes pass, sometimes fail

```bash
# Run specific test multiple times
npx playwright test --repeat-each=3

# Run in headed mode to observe
npx playwright test --headed

# Check for network/timing issues
npx playwright test --debug
```

### Selector Issues

**Issue**: "Locator not found" errors

```bash
# Run analyzer to find correct selectors
npx ts-node src/analyzer/loginPageAnalyzer.ts

# Update selectors in test file with found values
```

### Out of Memory

**Issue**: Tests crash with memory error

```bash
# Reduce workers
npx playwright test --workers=1

# Increase Node memory
NODE_OPTIONS=--max-old-space-size=4096 npm test
```

---

## Advanced Usage

### Parallel Execution

```bash
# Run tests in parallel (default)
npx playwright test

# Run tests sequentially
npx playwright test --workers=1

# Run with 4 workers
npx playwright test --workers=4
```

### Filtering Tests

```bash
# Run tests matching pattern
npx playwright test -g "LOGIN"

# Run tests NOT matching pattern
npx playwright test -g "empty"

# Run specific test file
npx playwright test tests/login.spec.ts
```

### Recording Tests

```bash
# Generate trace for debugging
npx playwright test --trace on

# Record video
npx playwright test --record-video

# Take screenshots
npx playwright test --screenshot on
```

### Debug Mode

```bash
# Debug mode with step-through
npx playwright test --debug

# Debug specific test
npx playwright test -g "LOGIN_001" --debug

# Inspector mode
npx playwright test --trace on
```

### Custom Configuration

Edit `playwright.config.ts`:

```typescript
{
  workers: 4,              // Number of parallel workers
  timeout: 30000,          // Test timeout
  retries: 2,              // Retry failed tests
  reporter: 'html',        // Report format
  use: {
    trace: 'on-first-retry',  // Trace on failure
    screenshot: 'only-on-failure',
    video: 'retain-on-failure'
  }
}
```

### Environment Variables

Create `.env` file:

```env
BASE_URL=https://opensource-demo.orangehrmlive.com
DEBUG=false
TEST_TIMEOUT=30000
HEADLESS=true
```

Use in tests:

```typescript
const url = process.env.BASE_URL || 'https://...';
```

---

## Performance Optimization

### Reduce Execution Time

```bash
# Run tests in parallel (4 workers)
npx playwright test --workers=4

# Skip video/trace recording
# Edit playwright.config.ts:
use: {
  trace: 'off',
  screenshot: 'off',
  video: 'off'
}
```

### Monitor Performance

```bash
# Show test duration
npx playwright test

# Detailed timing information
npx playwright test --reporter=verbose
```

---

## CI/CD Integration

### GitHub Actions

```yaml
name: Tests
on: [push, pull_request]
jobs:
  test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v2
      - uses: actions/setup-node@v2
        with:
          node-version: '16'
      - run: npm install
      - run: npm test
      - uses: actions/upload-artifact@v2
        if: always()
        with:
          name: playwright-report
          path: reports/
```

### Jenkins

```groovy
pipeline {
  stages {
    stage('Install') {
      steps {
        sh 'npm install'
      }
    }
    stage('Test') {
      steps {
        sh 'npm test'
      }
    }
  }
  post {
    always {
      junit 'reports/junit/results.xml'
      publishHTML([
        reportDir: 'reports/html',
        reportFiles: 'index.html',
        reportName: 'Playwright Report'
      ])
    }
  }
}
```

---

## Test Maintenance

### Updating Tests

When login page changes:

1. Run analyzer:
   ```bash
   npx ts-node src/analyzer/loginPageAnalyzer.ts
   ```

2. Review detected elements and selectors

3. Update test selectors if needed

4. Run tests to verify:
   ```bash
   npm test
   ```

### Adding Tests

1. Add test data to `data/login_test_data.json`
2. Tests automatically generated from data
3. Run: `npm test`

### Removing Tests

1. Remove from `data/login_test_data.json`
2. Tests removed from next run

---

## Support and Help

- **View test results**: `npx playwright show-report reports/html`
- **Debug tests**: `npx playwright test --debug`
- **Check analyzer**: `npx ts-node src/analyzer/loginPageAnalyzer.ts`
- **Read logs**: Check `reports/` directory
- **Playwright docs**: https://playwright.dev

---

**Last Updated**: May 31, 2026
**Framework Version**: 1.0.0
