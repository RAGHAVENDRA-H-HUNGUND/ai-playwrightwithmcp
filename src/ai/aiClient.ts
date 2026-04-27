import axios from 'axios';
import { config } from '../../config/config';

export async function callAI(prompt: string): Promise<string> {
  const response = await axios.post(
    'https://api.openai.com/v1/chat/completions',
    {
      model: config.model,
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