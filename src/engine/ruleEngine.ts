export function ruleBasedTests(dom: any[]) {
  const tests: any[] = [];

  for (const el of dom) {
    if (el.tag === "INPUT" && el.type !== "hidden") {
      tests.push({
        test_name: `Validate ${el.name || el.id || "input"}`,
        steps: ["Enter valid data", "Submit"],
        expected_result: "Input accepted"
      });

      tests.push({
        test_name: `Negative test for ${el.name || "input"}`,
        steps: ["Enter invalid data", "Submit"],
        expected_result: "Validation error shown"
      });
    }

    if (el.tag === "BUTTON") {
      tests.push({
        test_name: `Verify ${el.text || "button"} click`,
        steps: ["Click button"],
        expected_result: "Action triggered"
      });
    }
  }

  return tests;
}