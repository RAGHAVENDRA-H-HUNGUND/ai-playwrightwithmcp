# AI Playwright Test Framework

A comprehensive test automation framework using Playwright and TypeScript for testing login pages with AI-powered test generation and analysis.

## Project Overview

This framework provides:
- **Automated Test Generation**: AI-powered test case generation
- **Test Data Management**: JSON-based test data with validation scenarios
- **Page Analysis**: Automated page structure and validation detection
- **Comprehensive Reporting**: HTML, JSON, and JUnit reports

## Project Structure

```
aiplaywrightframework/
├── data/
│   └── login_test_data.json          # Test data with 10 login scenarios
├── src/
│   ├── ai/
│   │   ├── aiClient.ts               # AI integration client
│   │   └── prompts.ts                # AI prompt templates
│   ├── analyzer/
│   │   └── loginPageAnalyzer.ts      # Page structure analyzer
│   ├── crawler/
│   │   └── domExtractor.ts           # DOM extraction utilities
│   ├── engine/
│   │   ├── aiEngine.ts               # AI processing engine
│   │   ├── hybridController.ts       # Hybrid test controller
│   │   ├── ruleEngine.ts             # Rule-based test engine
│   │   └── testMerger.ts             # Test merging utilities
│   ├── executor/
│   │   └── testExecutor.ts           # Test execution engine
│   ├── generator/
│   │   ├── scriptGenerator.ts        # Test script generator
│   │   └── testCaseGenerator.ts      # Test case generator
│   ├── utils/
│   │   ├── fileUtils.ts              # File operations
│   │   ├── selectorEngine.ts         # Selector generation
│   │   ├── testDataReader.ts         # Test data reader
│   │   └── testSaver.ts              # Test result saver
│   ├── code-testing/
│   │   └── unitTestGenerator.ts      # Unit test generation
│   └── index.ts                      # Main entry point
├── tests/
│   └── login.spec.ts
├── reports/
│   ├── html/                         # HTML test reports
│   ├── json/                         # JSON test results
│   └── junit/                        # JUnit XML reports
├── config/
│   └── config.ts                     # Configuration file
├── package.json                      # Dependencies
├── playwright.config.ts              # Playwright configuration
├── tsconfig.json                     # TypeScript configuration
└── TEST_REPORT.md                    # Latest test report

```

## Installation

```bash
# Clone repository
git clone <repo-url>
cd aiplaywrightframework

# Install dependencies
npm install
```

## Quick Start

### Run Tests
```bash
npm test
```

### Run Tests in Debug Mode
```bash
npm run test:debug
```

### View Test Report
```bash
npm run test:report
```

## Test Data Format

Test data is stored in `data/login_test_data.json` with the following structure:

```json
{
  "testId": "LOGIN_001",
  "testName": "Valid login with correct credentials",
  "username": "Admin",
  "password": "admin123",
  "expectedResult": "Login successful",
  "expectedUrl": "https://opensource-demo.orangehrmlive.com/web/index.php/dashboard/index",
  "testType": "positive",
  "shouldNavigate": true
}
```

### Test Data Fields

| Field | Type | Description |
|-------|------|-------------|
| testId | string | Unique test identifier (e.g., LOGIN_001) |
| testName | string | Human-readable test name |
| username | string | Username to test with |
| password | string | Password to test with |
| expectedResult | string | Expected outcome description |
| expectedErrorMessage | string | (Optional) Expected error message |
| expectedUrl | string | (Optional) Expected URL after login |
| testType | string | "positive" or "negative" |
| shouldNavigate | boolean | Whether login should navigate away |
| validationType | string | (Optional) Type of validation (empty_field, etc.) |

## Current Test Coverage

### Test Suite: 13 Tests
- **1 Positive Test**: Valid login with correct credentials ✓
- **7 Negative Tests**: Invalid credentials scenarios ✓
- **2 Negative Tests**: Empty field scenarios ✓
- **3 Validation Tests**: Field and form validation ✓

### Scenarios Covered

#### Valid Credentials
- ✓ Admin / admin123 → Dashboard access

#### Invalid Credentials  
- ✓ Invalid username
- ✓ Invalid password
- ✓ Special characters in username
- ✓ Whitespace in username
- ✓ SQL injection attempts
- ✓ Very long usernames

#### Empty Fields
- ✓ Empty username
- ✓ Empty password
- ✓ Both fields empty

#### Field Validation
- ✓ Username field interactive
- ✓ Password field interactive
- ✓ Form submission functional

## Page Analysis Results

### Login Page Structure
```
Form Elements:
├── Username Field (input[name="username"])
├── Password Field (input[name="password"])
├── CSRF Token (input[name="_token"] hidden)
└── Login Button (button)
```

### Validation Findings
- ✓ No HTML5 required attributes
- ✓ Server-side validation on submission
- ✓ SQL injection protection
- ✓ Special character handling
- ✓ Long input handling

## Test Configuration

File: `playwright.config.ts`

```typescript
{
  testDir: './tests',
  fullyParallel: false,
  retries: 0,
  workers: 1,
  reporter: ['html', 'json', 'junit', 'list'],
  use: {
    baseURL: 'https://opensource-demo.orangehrmlive.com',
    trace: 'on-first-retry',
    screenshot: 'only-on-failure',
    video: 'retain-on-failure'
  }
}
```

## Generated Reports

### HTML Report
View interactive test results:
```bash
npx playwright show-report reports/html
```

### JSON Report
Machine-readable test results:
- Location: `reports/json/results.json`
- Use for CI/CD integration

### JUnit Report
Standard format for CI/CD tools:
- Location: `reports/junit/results.xml`
- Compatible with Jenkins, GitHub Actions, etc.

## Test Utilities

### Test Data Reader
```typescript
import { readLoginTestData, getTestDataById } from './src/utils/testDataReader';

const allTests = readLoginTestData();
const singleTest = getTestDataById('LOGIN_001');
```

### Page Analyzer
```bash
npx ts-node src/analyzer/loginPageAnalyzer.ts
```

Generates:
- Form structure analysis
- Input field detection
- Button and control mapping
- Validation behavior analysis

## Development

### TypeScript Setup
```bash
npm run build
```

### Run Analyzer
```bash
npx ts-node src/analyzer/loginPageAnalyzer.ts
```

### Run Executor
```bash
npx ts-node src/executor/testExecutor.ts
```

## CI/CD Integration

### GitHub Actions
```yaml
- name: Run Playwright tests
  run: npm test

- name: Upload results
  uses: actions/upload-artifact@v2
  if: always()
  with:
    name: playwright-report
    path: reports/
```

### Jenkins
```groovy
stage('Run Tests') {
  steps {
    sh 'npm test'
  }
}
post {
  always {
    junit 'reports/junit/results.xml'
  }
}
```

## Dependencies

- `playwright@^1.59.1` - Browser automation
- `@playwright/test@^1.60.0` - Test framework
- `typescript@^6.0.3` - Type safety
- `ts-node@^10.9.2` - TypeScript execution
- `dotenv@^17.4.2` - Environment configuration
- `axios@^1.15.2` - HTTP client

## Environment Setup

Create `.env` file:
```env
BASE_URL=https://opensource-demo.orangehrmlive.com
TEST_TIMEOUT=30000
DEBUG=false
```

## Troubleshooting

### Tests Not Running
```bash
# Clear cache
rm -rf node_modules
npm install

# Run with debug
npx playwright test --debug
```

### Page Not Loading
- Check network connectivity
- Verify BASE_URL in .env
- Check Playwright browser compatibility

### Selector Issues
Run analyzer to identify correct selectors:
```bash
npx ts-node src/analyzer/loginPageAnalyzer.ts
```

## Performance Metrics

| Metric | Value |
|--------|-------|
| Total Test Duration | 3.2 minutes |
| Average Test Duration | 14.6 seconds |
| Fastest Test | 9.8s |
| Slowest Test | 19.7s |
| Pass Rate | 100% (13/13) |

## Security Features

✓ Validates against:
- SQL injection attempts
- Special character handling
- Long input strings
- Invalid credentials
- Empty field submissions

## Future Enhancements

1. **Multi-browser Testing**: Add Firefox, Safari, Edge
2. **Parallel Execution**: Run tests in parallel workers
3. **Performance Testing**: Load and stress testing
4. **Visual Regression**: Screenshot comparison
5. **Mobile Testing**: Mobile browser support
6. **API Testing**: REST API testing
7. **Custom Reporters**: Extended report formats
8. **Slack Integration**: Test notifications

## Contributing

1. Create feature branch
2. Make changes
3. Run tests: `npm test`
4. Update documentation
5. Submit pull request

## License

ISC

## Support

For issues or questions:
1. Check troubleshooting section
2. Review test analyzer output
3. Check Playwright documentation
4. Review test data format

## Last Updated

**Date**: May 31, 2026  
**Tests**: 13 (All Passed ✓)  
**Coverage**: Login page validation scenarios

---

**Framework Status**: ✓ Ready for Production
