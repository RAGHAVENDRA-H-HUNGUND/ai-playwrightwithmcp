export function mergeTests(ruleTests: any[], aiTests: any[]) {
  const map = new Map();

  const all = [...ruleTests, ...aiTests];

  for (const test of all) {
    const key = test.test_name?.toLowerCase();

    if (!map.has(key)) {
      map.set(key, test);
    }
  }

  return Array.from(map.values());
}