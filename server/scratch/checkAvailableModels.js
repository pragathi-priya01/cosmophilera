import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';
import { GoogleGenAI } from '@google/genai';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

dotenv.config({ path: path.join(__dirname, '../.env') });

async function checkModels() {
  const apiKey = process.env.GEMINI_API_KEY;
  console.log('Testing GEMINI_API_KEY:', apiKey ? `${apiKey.substring(0, 8)}...` : 'MISSING');

  const ai = new GoogleGenAI({ apiKey });

  const candidateModels = [
    'gemini-2.0-flash',
    'gemini-2.0-flash-lite',
    'gemini-1.5-flash',
    'gemini-1.5-pro',
    'gemini-2.5-flash',
    'gemini-3.6-flash'
  ];

  for (const modelName of candidateModels) {
    console.log(`\nTesting model "${modelName}"...`);
    try {
      const res = await ai.models.generateContent({
        model: modelName,
        contents: "Respond with only the word ONLINE"
      });
      console.log(`SUCCESS [${modelName}]: "${res.text ? res.text.trim() : 'empty'}"`);
    } catch (err) {
      console.log(`FAILED [${modelName}]: ${err.message}`);
    }
  }
}

checkModels();
