import { exec } from 'child_process';

export function runTests(): Promise<void> {
  return new Promise((resolve, reject) => {
    exec('npx playwright test', (error, stdout, stderr) => {
      console.log(stdout);
      console.error(stderr);

      if (error) reject(error);
      else resolve();
    });
  });
}