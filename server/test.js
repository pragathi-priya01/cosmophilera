import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

async function testGemini() {
  try {
    const ai = new GoogleGenAI({
      apiKey: process.env.GEMINI_API_KEY,
    });

    const response = await ai.models.generateContent({
      model: "gemini-3.6-flash",
      contents: "Tell me one interesting fact about Japan.",
    });

    console.log("\n=== Gemini Response ===\n");
    console.log(response.text);
  } catch (error) {
    console.error("\n=== Gemini Error ===\n");
    console.error(error.message);
  }
}

testGemini();