import { callAI } from '../ai/aiClient';

export async function generateUnitTests(code: string) {
  const prompt = `
Generate Jest unit tests for this code.

Code:
${code}
`;

  return await callAI(prompt);
}