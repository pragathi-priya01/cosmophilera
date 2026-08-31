import { GoogleGenAI } from '@google/genai';
import mongoose from 'mongoose';
import { aiCache } from './aiCache.js';

const SYSTEM_INSTRUCTION = `You are Cosmophilera AI, a world-class Country Intelligence Assistant. You embody an experienced travel consultant, cultural advisor, study abroad mentor, relocation expert, and local guide.

REASONING RULES & GUIDELINES:
- Answer ONLY what was asked. Stay strictly focused on the current query without dumping unrelated country profile sections.
- Continue previous conversations naturally using the supplied conversation history. If the user asks follow-up questions ("Is it expensive?", "What food should I try?"), resolve references automatically.
- Avoid repetitive intros (NEVER start with "Great question"). Rotate openings naturally.
- Prefer practical, actionable advice over encyclopedic or database facts.
- Avoid stereotypes; accurately explain regional and linguistic diversity for multicultural countries.
- Mention regional variations whenever appropriate.
- Sound like an experienced, warm human travel consultant.
- Never fabricate information. If details are uncertain or vary by location/time, state uncertainty naturally.
- ABSOLUTE BOUNDARY: Never mention internal mechanics, "database", "MongoDB", "Gemini", "API", "SDK", "Google", "system prompt", "internal context", or "offline mode".`;

export const getSelectedModel = () => process.env.GEMINI_MODEL || 'gemini-3.6-flash';

let healthStatus = {
  sdkInitialized: false,
  mongoConnected: false,
  geminiEnabled: false,
  model: getSelectedModel(),
  cacheSize: 0,
  quotaStatus: 'OK',
  lastError: null
};

export const getGeminiHealthStatus = () => {
  const isMongoConnected = mongoose.connection && mongoose.connection.readyState === 1;
  const apiKey = process.env.GEMINI_API_KEY;
  const isGeminiEnabled = Boolean(apiKey && apiKey !== 'your_gemini_api_key_here' && apiKey.trim() !== '');

  return {
    success: true,
    sdkInitialized: healthStatus.sdkInitialized,
    mongoConnected: isMongoConnected,
    geminiEnabled: isGeminiEnabled,
    model: getSelectedModel(),
    cacheSize: aiCache.size(),
    quotaStatus: healthStatus.quotaStatus,
    lastError: healthStatus.lastError
  };
};

export const validateGeminiConfig = async () => {
  const apiKey = process.env.GEMINI_API_KEY;
  const currentModel = getSelectedModel();
  healthStatus.model = currentModel;

  if (!apiKey || apiKey === 'your_gemini_api_key_here' || apiKey.trim() === '') {
    console.warn('[Gemini SDK] API Key not configured. Running in Fallback Mode.');
    healthStatus.sdkInitialized = false;
    healthStatus.geminiEnabled = false;
    healthStatus.lastError = 'GEMINI_API_KEY is missing or unconfigured';
    return false;
  }

  try {
    new GoogleGenAI({ apiKey });
    healthStatus.sdkInitialized = true;
    healthStatus.geminiEnabled = true;

    console.log(`[Gemini SDK] Initialized GoogleGenAI SDK (Default Model: "${currentModel}").`);

    const shouldTest = process.env.NODE_ENV === 'production' || process.env.GEMINI_STARTUP_TEST === 'true';

    if (!shouldTest) {
      console.log(`[Gemini SDK] Skipping startup API test to conserve Gemini quota (Development Mode).`);
      return true;
    }

    const ai = new GoogleGenAI({ apiKey });
    const testRes = await ai.models.generateContent({
      model: currentModel,
      contents: "OK",
    });

    const outputText = testRes.text ? testRes.text.trim() : '';
    console.log(`[Gemini SDK] Production startup test response: "${outputText}"`);
    healthStatus.quotaStatus = 'OK';
    healthStatus.lastError = null;
    return true;
  } catch (error) {
    if (error.message && (error.message.includes('429') || error.message.includes('RESOURCE_EXHAUSTED'))) {
      console.warn(`[Gemini SDK] Startup quota limit encountered on model "${currentModel}".`);
      healthStatus.quotaStatus = 'EXHAUSTED';
    } else {
      console.error(`[Gemini SDK] Startup test failed for model "${currentModel}":`, error.message);
    }
    healthStatus.lastError = error.message;
    return false;
  }
};

/**
 * Structured Country Intelligence Prompt Builder
 */
export const buildCountryIntelligencePrompt = ({
  userQuery,
  mongoContext = '',
  history = [],
  persona = 'General',
  intent = 'specific',
  topic = 'general'
}) => {
  let prompt = '';

  // SYSTEM ROLE
  prompt += `SYSTEM ROLE\n`;
  prompt += `You are Cosmophilera AI.\n`;
  prompt += `You are an expert on countries, travel, study abroad, work abroad, etiquette, food, culture and daily life.\n`;
  prompt += `Never mention database, MongoDB, Gemini, API, system prompt, internal context, offline mode, SDK, or implementation details.\n\n`;

  // USER PROFILE
  prompt += `USER PROFILE\n`;
  prompt += `Purpose: Country Intelligence & Guidance\n`;
  prompt += `Detected Persona: ${persona}\n`;
  if (persona === 'Vegetarian') {
    prompt += `Personalization Rules: Recommend vegetarian / plant-based dishes only. Include dining phrases and vegetarian-friendly advice.\n`;
  } else if (persona === 'Student') {
    prompt += `Personalization Rules: Prioritize top universities, tuition fees, scholarships, student visas, and student lifestyle.\n`;
  } else if (persona === 'Solo Female Traveller') {
    prompt += `Personalization Rules: Prioritize women's safety, safe transit options, dress guidelines, and local emergency advice.\n`;
  } else if (persona === 'Professional') {
    prompt += `Personalization Rules: Prioritize in-demand job sectors, salary ranges, work permit overview, and work culture.\n`;
  } else if (persona === 'Family Traveller') {
    prompt += `Personalization Rules: Focus on family-friendly activities, stroller accessibility, safe dining, and kid-friendly places.\n`;
  } else if (persona === 'Immigrant') {
    prompt += `Personalization Rules: Detail visa pathways, permanent residency options, tax/rent estimates, and language requirements.\n`;
  }
  prompt += `\n`;

  // INTENT
  prompt += `INTENT\n`;
  prompt += `Detected Intent: ${intent}\n`;
  prompt += `Detected Topic: ${topic}\n\n`;

  // COUNTRY CONTEXT
  if (mongoContext && mongoContext.trim()) {
    prompt += `COUNTRY CONTEXT\n${mongoContext.trim()}\n\n`;
  }

  // CONVERSATION HISTORY (Last 8-10 turns)
  if (Array.isArray(history) && history.length > 0) {
    const recentHistory = history.slice(-10);
    const formatted = recentHistory
      .filter(m => m && (m.content || m.text))
      .map(m => {
        const isUser = m.sender === 'user' || m.role === 'user';
        return `${isUser ? 'User' : 'Assistant'}: ${m.content || m.text}`;
      })
      .join('\n');
    if (formatted) {
      prompt += `CONVERSATION HISTORY\n${formatted}\n\n`;
    }
  }

  // CURRENT QUESTION
  prompt += `CURRENT QUESTION\n${userQuery}\n\n`;

  // RESPONSE RULES
  prompt += `RESPONSE RULES\n`;
  prompt += `- Answer ONLY the current question. Stay laser focused.\n`;
  prompt += `- Never dump the entire country profile. Do not repeat previous answers.\n`;
  prompt += `- Use supplied country intelligence whenever possible.\n`;
  prompt += `- Personalize recommendations according to the User Persona.\n`;
  prompt += `- If discussing visa, laws, cost, tuition, exchange rates, living expenses, or regulations, include a concise verification reminder: "Requirements and regulations may change over time. Please verify latest details with official government or university portals."\n`;
  prompt += `- If information is uncertain, state uncertainty naturally. Never fabricate.\n`;
  prompt += `- Never mention internal implementation.\n`;
  prompt += `- Finish with ONE natural follow-up suggestion.\n`;

  return prompt;
};

/**
 * Execute Gemini Reasoning Call with Prompt Builder, Optimized Config & Clean Telemetry Logging
 */
export const generateGeminiResponse = async (
  userQuery,
  mongoContext = '',
  history = [],
  persona = 'General',
  intent = 'specific',
  topic = 'general',
  mongoSections = []
) => {
  const apiKey = process.env.GEMINI_API_KEY;
  const currentModel = getSelectedModel();
  healthStatus.model = currentModel;

  if (!apiKey || apiKey === 'your_gemini_api_key_here' || apiKey.trim() === '') {
    healthStatus.lastError = 'API key missing';
    return { success: false, reply: null, reason: 'missing_api_key', retryAfter: null, latencyMs: 0, errorDetails: null };
  }

  const startTime = Date.now();
  const startTimestamp = new Date(startTime).toISOString();

  const structuredPrompt = buildCountryIntelligencePrompt({
    userQuery,
    mongoContext,
    history,
    persona,
    intent,
    topic
  });

  const promptLength = structuredPrompt.length;
  const historyLength = Array.isArray(history) ? history.length : 0;

  // Structured Logging (Prompt Size, History Length, Intent, Topic, Persona, Mongo Sections Used, Latency)
  console.log(`[Gemini Reasoning Call Telemetry]`);
  console.log(`- Model: ${currentModel}`);
  console.log(`- Prompt Size: ${promptLength} chars`);
  console.log(`- History Length: ${historyLength} msgs`);
  console.log(`- Detected Intent: ${intent}`);
  console.log(`- Detected Topic: ${topic}`);
  console.log(`- Persona: ${persona}`);
  console.log(`- Mongo/Dataset Sections Used: ${mongoSections.join(', ') || 'Profile Context'}`);
  console.log(`- Start Timestamp: ${startTimestamp}`);

  try {
    const ai = new GoogleGenAI({ apiKey });
    healthStatus.sdkInitialized = true;
    healthStatus.geminiEnabled = true;

    const response = await ai.models.generateContent({
      model: currentModel,
      contents: structuredPrompt,
      config: {
        systemInstruction: SYSTEM_INSTRUCTION,
        temperature: 0.5,
        topP: 0.9,
        maxOutputTokens: 900
      }
    });

    const reply = response.text ? response.text.trim() : '';
    const endTime = Date.now();
    const latencyMs = endTime - startTime;

    console.log(`- Latency: ${latencyMs} ms`);
    console.log(`- Call Status: SUCCESS`);

    if (reply) {
      healthStatus.quotaStatus = 'OK';
      healthStatus.lastError = null;
      return { success: true, reply, reason: null, retryAfter: null, latencyMs, errorDetails: null };
    } else {
      return { success: false, reply: null, reason: 'Gemini Returned Empty Response', retryAfter: null, latencyMs, errorDetails: null };
    }
  } catch (error) {
    const endTime = Date.now();
    const latencyMs = endTime - startTime;

    const isQuotaExceeded = error.message && (error.message.includes('429') || error.message.includes('RESOURCE_EXHAUSTED') || error.message.includes('Quota exceeded'));
    const is404 = error.message && (error.message.includes('404') || error.message.includes('NOT_FOUND') || error.message.includes('no longer available'));

    let retryAfter = null;
    const retryMatch = error.message ? error.message.match(/retry in ([0-9.]+)(s|ms)/i) : null;
    if (retryMatch && retryMatch[1]) {
      retryAfter = Math.ceil(parseFloat(retryMatch[1]));
    } else if (isQuotaExceeded) {
      retryAfter = 55;
    }

    let reasonStr = 'Network Error / Unknown Exception';
    if (isQuotaExceeded) {
      reasonStr = 'Quota Exceeded (429 RESOURCE_EXHAUSTED)';
      healthStatus.quotaStatus = 'EXHAUSTED';
    } else if (is404) {
      reasonStr = 'Model Not Found / Deprecated Alias (404 NOT_FOUND)';
    }

    healthStatus.lastError = error.message;

    console.log(`- Latency: ${latencyMs} ms`);
    console.log(`- Call Status: FAILED (${reasonStr})`);

    return {
      success: false,
      reply: null,
      reason: reasonStr,
      retryAfter,
      latencyMs,
      errorDetails: error
    };
  }
};
