import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

const candidates = [
  "gemini-2.0-flash-lite-001",
  "gemini-2.0-flash-lite",
  "gemini-2.0-flash-001",
  "gemini-2.0-flash",
  "gemini-2.5-flash",
  "gemini-3.6-flash",
  "gemini-flash-latest",
  "gemini-flash-lite-latest"
];

async function checkModels() {
  const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

  for (const model of candidates) {
    console.log(`Testing ${model}...`);
    try {
      const res = await ai.models.generateContent({
        model: model,
        contents: "Hi, answer in one word: OK"
      });
      console.log(`>>> SUCCESS for ${model}:`, res.text?.trim());
      process.exit(0);
    } catch (e) {
      console.log(`>>> ERROR for ${model}:`, e.message || e);
    }
    // Wait 2 seconds between model tests to avoid 429 quota bursts
    await new Promise(r => setTimeout(r, 2000));
  }
}

checkModels();
