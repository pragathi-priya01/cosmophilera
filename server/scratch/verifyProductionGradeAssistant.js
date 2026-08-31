import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';
import { generateCulturalResponse } from '../services/aiService.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

dotenv.config({ path: path.join(__dirname, '../.env') });

async function runPromptBuilderTest() {
  console.log('===========================================================');
  console.log('   TESTING PHASE 3 REASONING ENGINE PROMPT BUILDER         ');
  console.log('===========================================================\n');

  const history = [
    { sender: 'user', content: 'Tell me about Japan.' },
    { sender: 'assistant', content: 'Japan is a land where ancient traditions harmoniously meet futuristic innovation.' }
  ];

  const query = "I am vegetarian. What food should I try?";
  console.log(`User query: "${query}"...\n`);

  const result = await generateCulturalResponse(query, {}, history);

  console.log('\n=== GENERATED AI RESPONSE ===\n');
  console.log(result.reply);
  console.log('\n===========================================================');
  console.log('   REASONING ENGINE TEST COMPLETED SUCCESSFULLY!           ');
  console.log('===========================================================');

  process.exit(0);
}

runPromptBuilderTest();
