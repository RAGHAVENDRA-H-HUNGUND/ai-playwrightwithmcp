import { ruleBasedTests } from "./ruleEngine";
import { aiTests } from "../engine/aiengine";
import { mergeTests } from "./testMerger";

export async function generateHybridTests(dom: any[]) {
  console.log("Running Rule Engine...");
  const ruleTests = ruleBasedTests(dom);

  console.log("Running AI Engine...");
  let smartTests = [];

  try {
    smartTests = await aiTests(dom);
  } catch (e) {
    console.log("AI failed → fallback to rule engine only");
  }

  console.log("Merging results...");
  return mergeTests(ruleTests, smartTests);
}