/*import { chromium } from 'playwright';

export async function extractDOM(url: string): Promise<any> {
  const browser = await chromium.launch();
  const page = await browser.newPage();

  await page.goto(url, { waitUntil: 'domcontentloaded' });

  // ✅ Extract only useful elements
  const domSummary = await page.evaluate(() => {
    const elements = Array.from(
      document.querySelectorAll('input, button, select, textarea, a')
    );

    return elements.map((el: any) => {
      return {
        tag: el.tagName,
        id: el.id || null,
        name: el.name || null,
        type: el.type || null,
        placeholder: el.placeholder || null,
        text: el.innerText || el.textContent || null,
      };
    });
  });

  await browser.close();

  return domSummary;
// }*/
/*import { chromium } from 'playwright';
import fs from 'fs';
import path from 'path';

export async function extractDOM(url: string): Promise<any> {
  const browser = await chromium.launch();
  const page = await browser.newPage();

  await page.goto(url, { waitUntil: 'networkidle' });

  const domSummary = await page.evaluate(() => {
    const elements = Array.from(
      document.querySelectorAll('input, button, select, textarea, a, [role="button"]')
    );

    return elements.map((el: any) => ({
      tag: el.tagName,
      id: el.id || null,
      name: el.name || null,
      type: el.type || null,
      placeholder: el.placeholder || null,
      text: el.innerText || el.textContent || null,
    }));
  });

  await browser.close();

  // 🔥 SAVE DOM HERE
  const fileName = url
    .replace(/https?:\/\//, '')
    .replace(/[\/:?=&]/g, '_') + '.json';

  const dir = path.join(process.cwd(), 'reports', 'dom');

  fs.mkdirSync(dir, { recursive: true });

  const filePath = path.join(dir, fileName);

  fs.writeFileSync(
    filePath,
    JSON.stringify(domSummary, null, 2)
  );

  console.log(`DOM saved at: ${filePath}`);

  return domSummary;
}

*/
import { chromium } from 'playwright';
import fs from 'fs';
import path from 'path';

export async function extractDOM(url: string): Promise<any> {
  const browser = await chromium.launch();
  const page = await browser.newPage();

  await page.goto(url, { waitUntil: 'networkidle' });

  // ✅ Ensure page is stable
  await page.waitForLoadState('networkidle');
  await page.waitForTimeout(3000);

  // ✅ Try waiting for elements (but don't fail)
  try {
    await page.waitForSelector('input, button', { timeout: 10000 });
  } catch (e) {
    console.log("⚠️ No input/button found, continuing extraction...");
  }

  const domSummary = await page.evaluate(() => {
    const elements = Array.from(
      document.querySelectorAll('input, button, select, textarea, a, [role="button"]')
    );

    return elements.map((el: any) => ({
      tag: el.tagName,
      id: el.id || null,
      name: el.name || null,
      type: el.type || null,
      placeholder: el.placeholder || null,
      text: el.innerText || el.textContent || null,
    }));
  });

  console.log("✅ Extracted elements:", domSummary.length);

  await browser.close();

  // SAVE FILE
  const fileName = url.replace(/https?:\/\//, '').replace(/[\/:?=&]/g, '_') + '.json';
  const dir = path.join(process.cwd(), 'reports', 'dom');

  fs.mkdirSync(dir, { recursive: true });

  const filePath = path.join(dir, fileName);
  fs.writeFileSync(filePath, JSON.stringify(domSummary, null, 2));

  console.log(`📁 DOM saved at: ${filePath}`);

  return domSummary;
}