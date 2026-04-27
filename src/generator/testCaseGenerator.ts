/*import { callAI } from '../ai/aiClient';
import { generateTestCasesPrompt } from '../ai/prompts';

export async function generateTestCases(dom: string) {
  const prompt = generateTestCasesPrompt(dom);
  return await callAI(prompt);
}*/

import { extractDOM } from "../crawler/domExtractor";
import { generateHybridTests } from "../engine/hybridController";

export async function generateTestCases(url: string) {
  const dom = await extractDOM(url);

  const tests = await generateHybridTests(dom);

  return tests;
}