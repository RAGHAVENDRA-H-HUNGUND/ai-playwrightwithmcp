import axios from "axios";
import { config } from "../../config/config";

export async function aiTests(dom: any) {
  if (!config.openaiApiKey) return [];

  const prompt = `
Generate QA test cases from this UI JSON:

Return JSON only:
[
  {
    "test_name": "",
    "steps": [],
    "expected_result": ""
  }
]

UI:
${JSON.stringify(dom)}
`;

  const res = await axios.post(
    "https://api.openai.com/v1/chat/completions",
    {
      model: "gpt-4o-mini",
      messages: [{ role: "user", content: prompt }],
      temperature: 0.2
    },
    {
      headers: {
        Authorization: `Bearer ${config.openaiApiKey}`,
        "Content-Type": "application/json"
      }
    }
  );

  return JSON.parse(res.data.choices[0].message.content);
}