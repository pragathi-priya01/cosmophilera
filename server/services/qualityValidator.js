/**
 * Response Quality Validator Stage
 * Ensures every response adheres to Cosmophilera AI quality standards.
 */
export const validateResponseQuality = (text = '', intent = 'specific', topic = 'general', persona = 'General') => {
  if (!text || typeof text !== 'string') {
    return { isValid: false, cleanedText: text, issues: ['Empty response'] };
  }

  let cleaned = text.trim();
  const issues = [];

  // 1. Remove any accidental internal leakage
  const forbiddenPhrases = [
    /according to my database/gi,
    /in my database/gi,
    /mongodb/gi,
    /gemini/gi,
    /offline mode/gi,
    /internal system/gi,
    /as an ai model/gi
  ];

  for (const phraseRegex of forbiddenPhrases) {
    if (phraseRegex.test(cleaned)) {
      issues.push(`Removed internal term leakage matching ${phraseRegex}`);
      cleaned = cleaned.replace(phraseRegex, '');
    }
  }

  // 2. Ensure dynamic disclaimers for regulatory topics
  const regulatoryTopics = ['visa', 'study', 'jobs', 'cost_of_living', 'laws', 'safety'];
  if (regulatoryTopics.includes(topic) && !cleaned.toLowerCase().includes('change') && !cleaned.toLowerCase().includes('official')) {
    cleaned += `\n\n*Requirements and regulations may change over time. Please verify current details with official government or university portals.*`;
  }

  // 3. Ensure response ends cleanly with follow-up suggestions if missing
  if (!cleaned.toLowerCase().includes('next') && !cleaned.includes('?') && !cleaned.includes('---')) {
    cleaned += `\n\nWould you like more specific recommendations or travel advice for this destination?`;
  }

  return {
    isValid: true,
    cleanedText: cleaned,
    issues
  };
};
