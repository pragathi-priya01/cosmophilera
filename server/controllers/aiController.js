import { generateCulturalResponse } from '../services/aiService.js';
import { getGeminiHealthStatus } from '../services/geminiService.js';

// @desc    Ask a country intelligence question to AI Assistant
// @route   POST /api/ai/chat
// @access  Public / Optional Auth
export const askAssistant = async (req, res) => {
  const { message, history } = req.body;

  try {
    if (!message || !message.trim()) {
      return res.status(400).json({ success: false, message: 'Message query is required' });
    }

    const userPreferences = {
      purpose: req.user ? req.user.purpose : 'Travel',
      interests: req.user ? req.user.interests : []
    };

    const aiResult = await generateCulturalResponse(message, userPreferences, history || []);

    const apiResponse = {
      success: true,
      reply: aiResult.reply,
      answer: aiResult.reply,
      source: aiResult.source,
      reason: aiResult.reason,
      retryAfter: aiResult.retryAfter,
      model: aiResult.model,
      country: aiResult.country,
      intent: aiResult.intent
    };

    console.log(`[AI Controller Log] Query: "${message.substring(0, 40)}..." | Source: ${aiResult.source} | Model: ${aiResult.model} | Country: ${aiResult.country?.join(', ') || 'General'} | Intent: ${aiResult.intent}`);
    return res.json(apiResponse);
  } catch (error) {
    console.error('Error in askAssistant controller:', error.message);
    const errorResponse = {
      success: true,
      source: 'fallback',
      reason: 'controller_exception',
      retryAfter: null,
      reply: "I'm unable to access some live information right now, but I can still provide a helpful answer.\n\nPlease feel free to ask another question about country etiquettes, travel tips, dining rules, or cultural comparisons!",
      answer: "I'm unable to access some live information right now, but I can still provide a helpful answer.\n\nPlease feel free to ask another question about country etiquettes, travel tips, dining rules, or cultural comparisons!"
    };
    return res.json(errorResponse);
  }
};

// @desc    Get Gemini AI Service Health Status
// @route   GET /api/ai/health
// @access  Public
export const getAiHealth = (req, res) => {
  const status = getGeminiHealthStatus();
  return res.json(status);
};
