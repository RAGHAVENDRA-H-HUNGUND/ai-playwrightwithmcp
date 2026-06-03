import axios from 'axios';
import { config } from '../../config/config';
import { CONFIG } from '../../config/constants';

export async function callAI(prompt: string): Promise<string> {
  const response = await axios.post(
    CONFIG.API.OPENAI_ENDPOINT,
    {
      model: CONFIG.API.AI_MODEL,
      messages: [{ role: 'user', content: prompt }],
    },
    {
      headers: {
        Authorization: `Bearer ${config.openaiApiKey}`,
      },
    }
  );

  return response.data.choices[0].message.content;
}