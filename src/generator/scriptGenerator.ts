/*import { callAI } from '../ai/aiClient';
import { generateScriptPrompt } from '../ai/prompts';

export async function generateScript(testCases: string) {
  const prompt = generateScriptPrompt(testCases);
  return await callAI(prompt);
}*/
import fs from 'fs';
import path from 'path';
import { callAI } from '../ai/aiClient';
import { generateScriptPrompt } from '../ai/prompts';
import { getSelector } from '../utils/selectorEngine';

export async function generateScript(testCases: any[], url: string) {
  let aiScript = '';

  // ✅ Try AI
  try {
    console.log("Running AI Script Generator...");
    const prompt = generateScriptPrompt(JSON.stringify(testCases));
    aiScript = await callAI(prompt);
  } catch (err) {
    console.log("AI failed → using rule-based script generator");
  }

  // ✅ Fallback (rule-based)
  const finalScript = aiScript || generateRuleScript(testCases, url);

  // ✅ Save file
  saveScript(finalScript, url);
}

function generateRuleScript(tests: any[], url: string) {
  const dom = loadDOM(url);

  let content = `
import { test, expect } from '@playwright/test';

test.describe('Auto Generated Tests', () => {
`;

  tests.forEach((t) => {
    content += `
  test('${t.test_name}', async ({ page }) => {
    await page.goto('${url}');
`;

    t.steps.forEach((step: string) => {
      const s = step.toLowerCase();

      // 🔍 Find relevant element from DOM
      const usernameField = dom.find((el: any) => el.name === 'username');
      const passwordField = dom.find((el: any) => el.name === 'password');
      const button = dom.find((el: any) => el.tag === 'BUTTON');

      if (s.includes('username') && usernameField) {
        content += `
    await page.fill('${getSelector(usernameField)}', 'Admin');`;
      }

      if (s.includes('password') && passwordField) {
        content += `
    await page.fill('${getSelector(passwordField)}', 'admin123');`;
      }

      if (s.includes('click') || s.includes('submit')) {
        if (button) {
          content += `
    await page.click('${getSelector(button)}');`;
        }
      }
    });

    content += `
    await expect(page).toBeTruthy();
  });
`;
  });

  content += `
});
`;

  return content;
}

function saveScript(script: string, url: string) {
  const fileName = url
    .replace(/https?:\/\//, '')
    .replace(/[\/:?=&]/g, '_') + '.spec.ts';

  const dir = path.join(process.cwd(), 'tests');

  fs.mkdirSync(dir, { recursive: true });

  const filePath = path.join(dir, fileName);

  fs.writeFileSync(filePath, script);

  console.log(`🧾 Script saved at: ${filePath}`);
}

function loadDOM(url: string) {
  const fileName = url
    .replace(/https?:\/\//, '')
    .replace(/[\/:?=&]/g, '_') + '.json';

  const filePath = `reports/dom/${fileName}`;

  if (!fs.existsSync(filePath)) {
    console.log("⚠️ DOM file not found");
    return [];
  }

  return JSON.parse(fs.readFileSync(filePath, 'utf-8'));
}