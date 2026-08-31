import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';
import { generateCulturalResponse } from '../services/aiService.js';
import { validateGeminiConfig } from '../services/geminiService.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

dotenv.config({ path: path.join(__dirname, '../.env') });

async function runTests() {
  console.log('=== STARTING COSMOPHILERA GEMINI AI INTEGRATION TESTS ===\n');
  validateGeminiConfig();

  const testQueries = [
    { name: "1. Overview Query", query: "Tell me about Japan.", history: [] },
    { name: "2. Language Phrases Query", query: "What are useful Tamil phrases?", history: [] },
    { name: "3. Alcohol Laws Query", query: "Can tourists drink alcohol in UAE?", history: [] },
    { name: "4. University Study Query", query: "Best universities in Germany.", history: [] },
    { name: "5. Cost of Living Query", query: "How expensive is Switzerland?", history: [] },
    { name: "6. Comparison Query", query: "Compare Canada and Australia for international students.", history: [] },
    { name: "7. Dietary Preference Query", query: "I'm vegetarian travelling to Japan.", history: [] },
  ];

  for (const test of testQueries) {
    console.log(`--- ${test.name} ---`);
    console.log(`User: "${test.query}"`);
    try {
      const response = await generateCulturalResponse(test.query, { purpose: 'Travel' }, test.history);
      console.log(`AI Response:\n${response.substring(0, 300)}...\n`);
    } catch (err) {
      console.error(`FAILED: ${test.name}`, err.message);
    }
  }

  console.log('--- 8. Multi-Turn Anaphora Memory Resolution Test ---');
  let memoryHistory = [];

  const turn1 = "Tell me about France.";
  console.log(`Turn 1 User: "${turn1}"`);
  const resp1 = await generateCulturalResponse(turn1, {}, memoryHistory);
  console.log(`Turn 1 Response:\n${resp1.substring(0, 200)}...\n`);
  memoryHistory.push({ sender: 'user', content: turn1 });
  memoryHistory.push({ sender: 'assistant', content: resp1 });

  const turn2 = "How expensive is it?";
  console.log(`Turn 2 User: "${turn2}"`);
  const resp2 = await generateCulturalResponse(turn2, {}, memoryHistory);
  console.log(`Turn 2 Response:\n${resp2.substring(0, 200)}...\n`);
  memoryHistory.push({ sender: 'user', content: turn2 });
  memoryHistory.push({ sender: 'assistant', content: resp2 });

  const turn3 = "What food should I try?";
  console.log(`Turn 3 User: "${turn3}"`);
  const resp3 = await generateCulturalResponse(turn3, {}, memoryHistory);
  console.log(`Turn 3 Response:\n${resp3.substring(0, 200)}...\n`);

  console.log('=== ALL TESTS COMPLETED ===');
  process.exit(0);
}

runTests();
