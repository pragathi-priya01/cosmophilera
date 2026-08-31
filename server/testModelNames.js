import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

const testModels = [
  "gemini-2.5-flash",
  "gemini-3.6-flash",
  "gemini-2.0-flash",
  "gemini-2.0-flash-001",
  "gemini-2.0-flash-lite",
  "gemini-flash-latest",
  "gemini-2.5-pro",
  "gemini-3.5-flash"
];

async function testEachModel() {
  const ai = new GoogleGenAI({
    apiKey: process.env.GEMINI_API_KEY,
  });

  for (const modelName of testModels) {
    console.log(`\nTesting model: ${modelName}...`);
    try {
      const response = await ai.models.generateContent({
        model: modelName,
        contents: "Hello, reply with only the word WORKING.",
      });
      console.log(` SUCCESS (${modelName}):`, response.text?.trim());
    } catch (err) {
      console.log(` FAILED (${modelName}):`, err.message);
    }
  }
}

testEachModel();
