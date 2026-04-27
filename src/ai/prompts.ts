/*export const generateTestCasesPrompt = (dom: string) => `
You are a QA expert.

Generate test cases from this HTML.

Return JSON:
[
  {
    "test_name": "",
    "steps": [],
    "expected_result": ""
  }
]

HTML:
${dom}
`;

export const generateScriptPrompt = (testCases: string) => `
Convert test cases into Playwright TypeScript tests.

Include:
- test.describe
- test()
- expect()

Test Cases:
${testCases}
`;*/
export const generateTestCasesPrompt = (dom: any) => `
You are a QA expert.

Given the following UI elements in JSON, generate test cases.

Focus on:
- Form validation
- Button actions
- Navigation

Return JSON:
[
  {
    "test_name": "",
    "steps": [],
    "expected_result": ""
  }
]

UI Elements:
${JSON.stringify(dom, null, 2)}
`;

export const generateScriptPrompt = (testCases: string) => `
Convert test cases into Playwright TypeScript tests.

Include:
- test.describe
- test()
- expect()

Test Cases:
${testCases}
`;