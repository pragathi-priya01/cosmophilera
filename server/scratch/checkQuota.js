import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

const modelsToTest = [
  "gemini-flash-latest",
  "gemini-2.0-flash-lite",
  "gemini-2.0-flash",
  "gemini-2.5-flash",
  "gemini-3.6-flash"
];

async function checkQuota() {
  const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
  for (const m of modelsToTest) {
    console.log(`Checking ${m}...`);
    try {
      const res = await ai.models.generateContent({
        model: m,
        contents: "Hi"
      });
      console.log(`>>> SUCCESS on ${m}:`, res.text?.trim());
      process.exit(0);
    } catch (err) {
      console.log(`>>> FAILED on ${m}:`, err.message?.substring(0, 100));
    }
  }
}

checkQuota();
