/**
 * Detect User Persona from Query & History
 */
export const detectUserPersona = (query = '', history = []) => {
  const combinedText = [
    query,
    ...history.slice(-6).map(m => m.content || m.text || '')
  ].join(' ').toLowerCase();

  if (combinedText.includes('vegetarian') || combinedText.includes('vegan') || combinedText.includes('plant-based') || combinedText.includes('meat-free')) {
    return 'Vegetarian';
  }
  if (combinedText.includes('student') || combinedText.includes('university') || combinedText.includes('study') || combinedText.includes('degree') || combinedText.includes('college') || combinedText.includes('scholarship')) {
    return 'Student';
  }
  if (combinedText.includes('solo female') || combinedText.includes('woman traveling alone') || combinedText.includes('female traveler') || combinedText.includes('women safety')) {
    return 'Solo Female Traveller';
  }
  if (combinedText.includes('job') || combinedText.includes('work') || combinedText.includes('career') || combinedText.includes('salary') || combinedText.includes('hire') || combinedText.includes('employed')) {
    return 'Professional';
  }
  if (combinedText.includes('family') || combinedText.includes('kids') || combinedText.includes('children') || combinedText.includes('toddler')) {
    return 'Family Traveller';
  }
  if (combinedText.includes('immigrate') || combinedText.includes('moving there') || combinedText.includes('relocate') || combinedText.includes('pr') || combinedText.includes('permanent residency')) {
    return 'Immigrant';
  }
  if (combinedText.includes('budget') || combinedText.includes('cheap') || lowerIncludesBackpack(combinedText)) {
    return 'Budget Traveller';
  }
  if (combinedText.includes('honeymoon') || combinedText.includes('couple') || combinedText.includes('partner') || combinedText.includes('anniversary')) {
    return 'Couple';
  }
  if (combinedText.includes('retire') || combinedText.includes('pension')) {
    return 'Retiree';
  }

  return 'General Traveller & Explorer';
};

const lowerIncludesBackpack = (text) => text.includes('backpack') || text.includes('hostel');
