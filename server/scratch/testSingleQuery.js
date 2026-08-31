import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';
import { generateCulturalResponse } from '../services/aiService.js';
import { validateGeminiConfig } from '../services/geminiService.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

dotenv.config({ path: path.join(__dirname, '../.env') });

async function runSingleTest() {
  console.log('=== TESTING GEMINI API LIVE RESPONSE ===');
  validateGeminiConfig();

  const query = "Tell me about Japan.";
  console.log(`Query: "${query}"`);
  
  const response = await generateCulturalResponse(query, { purpose: 'Travel' }, []);
  console.log('\n--- AI RESPONSE ---');
  console.log(response);
  console.log('-------------------\n');
  process.exit(0);
}

runSingleTest();
