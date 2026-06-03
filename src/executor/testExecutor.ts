import { exec } from 'child_process';
import fs from 'fs';
import path from 'path';

export function runTests(): Promise<void> {
  return new Promise((resolve, reject) => {
    console.log('🚀 Starting Playwright tests...');
    exec('npx playwright test', (error, stdout, stderr) => {
      console.log(stdout);
      if (stderr) {
        console.error(stderr);
      }

      if (error) {
        console.error('❌ Test execution failed:', error.message);
        reject(error);
      } else {
        console.log('✓ Test execution completed successfully');
        resolve();
      }
    });
  });
}

export async function generateTestReport(): Promise<void> {
  return new Promise((resolve, reject) => {
    console.log('📊 Generating test report...');
    exec('npx playwright show-report reports/html', (error, stdout, stderr) => {
      if (error && !error.message.includes('exited with code 0')) {
        console.error('Error generating report:', error);
        reject(error);
      } else {
        console.log('✓ Report generated successfully');
        resolve();
      }
    });
  });
}

export function getTestResults(): any {
  try {
    const resultsPath = path.join(process.cwd(), 'reports', 'json', 'results.json');
    if (fs.existsSync(resultsPath)) {
      const content = fs.readFileSync(resultsPath, 'utf-8');
      return JSON.parse(content);
    }
  } catch (error) {
    console.error('Error reading test results:', error);
  }
  return null;
}

export function printTestSummary(): void {
  try {
    const results = getTestResults();
    if (results && results.stats) {
      const { stats } = results;
      console.log('\n' + '='.repeat(60));
      console.log('📋 TEST SUMMARY');
      console.log('='.repeat(60));
      console.log(`Total Tests: ${stats.expected || 0}`);
      console.log(`Passed: ${stats.expected - stats.unexpected || 0} ✓`);
      console.log(`Failed: ${stats.unexpected || 0} ✗`);
      console.log(`Duration: ${(stats.duration / 1000).toFixed(2)}s`);
      console.log('='.repeat(60) + '\n');
    }
  } catch (error) {
    console.error('Error printing summary:', error);
  }
}