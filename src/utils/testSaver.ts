import fs from 'fs';
import path from 'path';

export interface TestResult {
  testId: string;
  testName: string;
  status: 'passed' | 'failed' | 'skipped';
  duration: number;
  errorMessage?: string;
  timestamp: string;
}

export interface TestSummary {
  totalTests: number;
  passedTests: number;
  failedTests: number;
  skippedTests: number;
  totalDuration: number;
  timestamp: string;
  results: TestResult[];
}

export function saveTests(tests: any[], url: string) {
  const fileName = url
    .replace(/https?:\/\//, '')
    .replace(/[\/:?=&]/g, '_') + '_tests.json';

  const dir = path.join(process.cwd(), 'reports', 'tests');

  fs.mkdirSync(dir, { recursive: true });

  const filePath = path.join(dir, fileName);

  fs.writeFileSync(
    filePath,
    JSON.stringify(tests, null, 2)
  );

  console.log(`🧪 Tests saved at: ${filePath}`);
}

export function saveTestResult(result: TestResult): void {
  const reportDir = path.join(process.cwd(), 'test-results');
  
  if (!fs.existsSync(reportDir)) {
    fs.mkdirSync(reportDir, { recursive: true });
  }

  const resultsFile = path.join(reportDir, 'test-results.json');
  let allResults: TestResult[] = [];

  if (fs.existsSync(resultsFile)) {
    try {
      const content = fs.readFileSync(resultsFile, 'utf-8');
      allResults = JSON.parse(content);
    } catch (error) {
      console.error('Error reading existing results:', error);
    }
  }

  allResults.push(result);
  fs.writeFileSync(resultsFile, JSON.stringify(allResults, null, 2));
  console.log(`✓ Test result saved: ${result.testId}`);
}

export function saveTestSummary(summary: TestSummary): void {
  const reportDir = path.join(process.cwd(), 'test-results');
  
  if (!fs.existsSync(reportDir)) {
    fs.mkdirSync(reportDir, { recursive: true });
  }

  const summaryFile = path.join(reportDir, 'summary.json');
  fs.writeFileSync(summaryFile, JSON.stringify(summary, null, 2));
  console.log('✓ Test summary saved');
}

export function generateTestReport(): string {
  const reportDir = path.join(process.cwd(), 'test-results');
  const resultsFile = path.join(reportDir, 'test-results.json');

  if (!fs.existsSync(resultsFile)) {
    return 'No test results available';
  }

  try {
    const results: TestResult[] = JSON.parse(fs.readFileSync(resultsFile, 'utf-8'));
    
    const passed = results.filter(r => r.status === 'passed').length;
    const failed = results.filter(r => r.status === 'failed').length;
    const skipped = results.filter(r => r.status === 'skipped').length;
    const totalDuration = results.reduce((sum, r) => sum + r.duration, 0);

    let report = '# Test Execution Report\n\n';
    report += `**Timestamp**: ${new Date().toISOString()}\n\n`;
    report += `## Summary\n`;
    report += `- **Total Tests**: ${results.length}\n`;
    report += `- **Passed**: ${passed} ✓\n`;
    report += `- **Failed**: ${failed} ✗\n`;
    report += `- **Skipped**: ${skipped} ⊘\n`;
    report += `- **Total Duration**: ${(totalDuration / 1000).toFixed(2)}s\n\n`;

    report += `## Detailed Results\n`;
    report += `| Test ID | Name | Status | Duration |\n`;
    report += `|---------|------|--------|----------|\n`;
    
    results.forEach(result => {
      const statusIcon = result.status === 'passed' ? '✓' : result.status === 'failed' ? '✗' : '⊘';
      report += `| ${result.testId} | ${result.testName} | ${statusIcon} ${result.status} | ${result.duration}ms |\n`;
    });

    return report;
  } catch (error) {
    console.error('Error generating report:', error);
    return 'Error generating report';
  }
}

export function clearTestResults(): void {
  const reportDir = path.join(process.cwd(), 'test-results');
  
  if (fs.existsSync(reportDir)) {
    fs.rmSync(reportDir, { recursive: true, force: true });
    console.log('✓ Test results cleared');
  }
}