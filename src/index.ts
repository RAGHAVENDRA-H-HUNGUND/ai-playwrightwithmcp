/*import { extractDOM } from './crawler/domExtractor';
import { generateTestCases } from './generator/testCaseGenerator';
import { generateScript } from './generator/scriptGenerator';
import { saveFile } from './utils/fileUtils';

async function run(url: string) {
  console.log('Extracting DOM...');
  const dom = await extractDOM(url);

  console.log('Generating test cases...');
  const testCases = await generateTestCases(dom);

  console.log('Generating Playwright script...');
  const script = await generateScript(testCases);

  saveFile('tests/generated.spec.ts', script);

  console.log('Done. Test file created.');
}

run('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');*/

/*import { generateTestCases } from "./generator/testCaseGenerator";
import { saveTests } from "./utils/testSaver";

async function run() {
  const url = "https://opensource-demo.orangehrmlive.com/web/index.php/auth/login";

  const tests = await generateTestCases(url);

  console.log("Generated Tests:", tests);

  // ✅ SAVE TESTS
  saveTests(tests, url);
}

run();*/

import { generateScript } from "./generator/scriptGenerator";
import { generateTestCases} from "./generator/testCaseGenerator";
import { saveTests } from "./utils/testSaver";

async function run() {
  const url = "https://opensource-demo.orangehrmlive.com/web/index.php/auth/login";

  const tests = await generateTestCases(url);

  saveTests(tests, url);

  // 🔥 NEW
  await generateScript(tests, url);
}