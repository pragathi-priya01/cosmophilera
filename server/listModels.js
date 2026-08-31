import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

async function listAllModels() {
  try {
    const ai = new GoogleGenAI({
      apiKey: process.env.GEMINI_API_KEY,
    });

    console.log("Fetching available models...");
    const response = await ai.models.list();
    console.log("=== Available Models ===");
    for await (const model of response) {
      console.log(`- Name: ${model.name} | Supported Actions: ${model.supportedGenerationMethods?.join(', ')}`);
    }
  } catch (error) {
    console.error("=== Error listing models ===");
    console.error(error);
  }
}

listAllModels();
