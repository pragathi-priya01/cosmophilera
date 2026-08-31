import { countriesData } from '../config/countriesData.js';
import { generateGeminiResponse, getSelectedModel } from './geminiService.js';
import { aiCache } from './aiCache.js';
import { detectUserPersona } from './personaDetector.js';
import { validateResponseQuality } from './qualityValidator.js';

/**
 * Stage 1: Intent Recognition Engine
 */
export const detectIntentAndTopic = (query) => {
  const lower = query.toLowerCase().trim();

  const isStaticFact = 
    lower.match(/\b(capital|population|currency|time zone|timezone|area|flag|coordinates|government|official language)\b/) ||
    lower.match(/^what is the (capital|population|currency|time zone|area|flag) of /i);

  const isCompare = lower.includes('compare') || lower.includes(' versus ') || lower.includes(' vs ') || lower.includes('difference between');
  const isOverview = lower.includes('tell me about') || lower.includes('overview') || lower.includes('everything about') || lower.includes('guide to') || lower.match(/^(what is|about) (japan|india|brazil|italy|morocco|germany|france|canada|uk|china|usa|switzerland|singapore|spain|denmark|iceland|turkey|uae|thailand)/);

  let intent = 'specific';
  if (isStaticFact) intent = 'static_fact';
  else if (isCompare) intent = 'comparison';
  else if (isOverview) intent = 'overview';

  let topic = 'general';

  if (lower.includes('pack') || lower.includes('packing') || lower.includes('clothes') || lower.includes('wear') || lower.includes('winter') || lower.includes('jacket')) {
    topic = 'packing';
  } else if (lower.includes('hug') || lower.includes('hugging') || lower.includes('bow') || lower.includes('bowing') || lower.includes('greet') || lower.includes('greeting') || lower.includes('touch') || lower.includes('etiquette') || lower.includes('manner')) {
    topic = 'etiquette';
  } else if (lower.includes('alcohol') || lower.includes('drink') || lower.includes('liquor') || lower.includes('beer') || lower.includes('wine') || lower.includes('law') || lower.includes('laws') || lower.includes('illegal') || lower.includes('fine') || lower.includes('rule')) {
    topic = 'laws';
  } else if (lower.includes('tip') || lower.includes('tipping') || lower.includes('gratuity')) {
    topic = 'tipping';
  } else if (lower.includes('phrase') || lower.includes('language') || lower.includes('speak') || lower.includes('spoken') || lower.includes('dialect') || lower.includes('words') || lower.includes('turkish') || lower.includes('tamil') || lower.includes('hindi') || lower.includes('french') || lower.includes('german') || lower.includes('japanese')) {
    topic = 'language';
  } else if (lower.includes('work-life') || lower.includes('work life') || lower.includes('job') || lower.includes('work') || lower.includes('career') || lower.includes('salary') || lower.includes('salaries') || lower.includes('demand') || lower.includes('working') || lower.includes('hour')) {
    topic = 'jobs';
  } else if (lower.includes('computer science') || lower.includes('cs') || lower.includes('university') || lower.includes('universities') || lower.includes('study') || lower.includes('student') || lower.includes('education') || lower.includes('college') || lower.includes('degree') || lower.includes('tuition')) {
    topic = 'study';
  } else if (lower.includes('vegetarian') || lower.includes('vegan') || lower.includes('food') || lower.includes('dish') || lower.includes('eat') || lower.includes('dining') || lower.includes('cuisine') || lower.includes('restaurant') || lower.includes('meal') || lower.includes('try')) {
    topic = 'food';
  } else if (lower.includes('safe') || lower.includes('safety') || lower.includes('woman') || lower.includes('women') || lower.includes('scam') || lower.includes('crime') || lower.includes('alone') || lower.includes('emergency') || lower.includes('dangerous') || lower.includes('safest')) {
    topic = 'safety';
  } else if (lower.includes('city') || lower.includes('cities') || lower.includes('place') || lower.includes('destination') || lower.includes('town')) {
    topic = 'cities';
  } else if (lower.includes('visa') || lower.includes('passport') || lower.includes('entry') || lower.includes('permit') || lower.includes('immigration')) {
    topic = 'visa';
  } else if (lower.includes('cost') || lower.includes('expensive') || lower.includes('cheap') || lower.includes('rent') || lower.includes('budget') || lower.includes('price')) {
    topic = 'cost_of_living';
  } else if (lower.includes('festival') || lower.includes('history') || lower.includes('culture') || lower.includes('tradition') || lower.includes('religion')) {
    topic = 'culture_history';
  } else if (lower.includes('tourist') || lower.includes('attraction') || lower.includes('visit') || lower.includes('hidden gem')) {
    topic = 'tourism';
  }

  return { intent, topic };
};

/**
 * Stage 2: Country Detection & Conversation Memory Resolution (Uses Local In-Memory Dataset)
 */
export const extractTargetCountries = async (query, history = []) => {
  const datasetNames = countriesData.map(c => c.name);
  const aliasMap = {
    'dubai': 'UAE',
    'united arab emirates': 'UAE',
    'uk': 'United Kingdom',
    'usa': 'United States',
    'tamil': 'India',
    'hindi': 'India'
  };

  const allKnownNames = Array.from(new Set([...datasetNames, 'Dubai', 'Japan', 'India', 'Germany', 'France', 'Italy']));
  const lowerQuery = query.toLowerCase();

  const matchedInQuery = [];
  for (const name of allKnownNames) {
    const lowerName = name.toLowerCase();
    const regex = new RegExp(`\\b${lowerName}\\b`, 'i');
    if (regex.test(lowerQuery)) {
      const canonical = aliasMap[lowerName] || name;
      if (!matchedInQuery.includes(canonical)) {
        matchedInQuery.push(canonical);
      }
    }
  }

  if (matchedInQuery.length === 0) {
    if (lowerQuery.includes('tamil') || lowerQuery.includes('hindi')) {
      matchedInQuery.push('India');
    }
  }

  if (matchedInQuery.length > 0) {
    return matchedInQuery;
  }

  // Conversation Memory Resolution
  if (history && Array.isArray(history)) {
    const recentHistory = history.slice(-10);
    for (let i = recentHistory.length - 1; i >= 0; i--) {
      const msgContent = recentHistory[i].content || recentHistory[i].text || '';
      for (const name of allKnownNames) {
        const regex = new RegExp(`\\b${name.toLowerCase()}\\b`, 'i');
        if (regex.test(msgContent.toLowerCase())) {
          const canonical = aliasMap[name.toLowerCase()] || name;
          return [canonical];
        }
      }
    }
  }

  return [];
};

/**
 * Selective Context Retrieval (Uses Local In-Memory JS/JSON Dataset - NO DB LOAD)
 */
export const getSelectiveMongoDBContext = async (countryNames, topic = 'general', intent = 'specific') => {
  if (!countryNames || countryNames.length === 0) {
    return {
      found: false,
      names: [],
      ids: [],
      sections: [],
      text: ''
    };
  }
  
  let formattedContext = '';
  let found = false;
  const names = [];
  const ids = [];
  const sections = [];

  const matchedCountries = countriesData.filter(c =>
    countryNames.some(n => n.toLowerCase() === c.name.toLowerCase() || n.toLowerCase() === (c.id || '').toLowerCase())
  );

  if (matchedCountries.length > 0) {
    found = true;
    formattedContext = matchedCountries.map(c => {
      names.push(c.name);
      ids.push(c.id || c.name);

      let sectionText = `Country: ${c.name} (${c.code || ''}, Region: ${c.region || ''})\n`;

      if (topic === 'food') {
        sections.push('Food & Cuisine', 'Food Etiquette');
        sectionText += `Food & Cuisine:\nDishes: ${c.food?.traditionalDishes?.map(d => d.name + ': ' + (d.description || '')).join('; ') || ''}\nEtiquette: ${c.food?.foodEtiquette || ''}\nEating Habits: ${c.food?.eatingHabits || ''}`;
      } else if (topic === 'language') {
        sections.push('Language Context', 'Phrases');
        sectionText += `Language:\nContext: ${c.language?.context || c.quickFacts?.language || ''}\nPhrases: ${c.language?.phrases?.map(p => `${p.phrase} (${p.translation || ''})`).join(', ') || ''}`;
      } else if (topic === 'etiquette') {
        sections.push('Etiquette', 'Dos & Donts');
        sectionText += `Etiquette & Rules:\nGreetings: ${c.etiquette?.greetings || ''}\nDining: ${c.etiquette?.diningManners || ''}\nWorkplace: ${c.etiquette?.workplaceBehavior || ''}\nPublic: ${c.etiquette?.publicBehavior || ''}\nDOs: ${c.cultureRules?.dos?.join('; ') || ''}\nDONTs: ${c.cultureRules?.donts?.join('; ') || ''}`;
      } else if (topic === 'study') {
        sections.push('Study Abroad Universities', 'Student Life');
        sectionText += `Study Abroad:\nUniversities: ${c.studyAbroad?.topUniversities?.join(', ') || ''}\nStudent Life: ${c.studyAbroad?.studentLife || ''}`;
      } else if (topic === 'jobs') {
        sections.push('Work Culture', 'Key Industries');
        sectionText += `Working Abroad:\nCulture: ${c.workingAbroad?.workCulture || ''}\nKey Industries: ${c.workingAbroad?.keyIndustries?.join(', ') || ''}\nSalary Note: ${c.workingAbroad?.averageSalaryNote || ''}`;
      } else if (topic === 'safety' || topic === 'cities') {
        sections.push('Travel Guide', 'Safety Tips');
        sectionText += `Travel & Safety:\nAttractions: ${c.travelGuide?.topAttractions?.join(', ') || ''}\nSafety Tips: ${c.travelGuide?.safetyTips?.join(', ') || ''}`;
      } else if (topic === 'cost_of_living') {
        sections.push('Cost of Living', 'Currency');
        sectionText += `Cost of Living:\nCost Overview: ${c.quickFacts?.costOfLiving || ''}\nCurrency: ${c.quickFacts?.currency || ''}`;
      } else if (topic === 'laws') {
        sections.push('Laws', 'Culture Rules');
        sectionText += `Laws & Conduct:\nSafety/Laws: ${c.quickFacts?.visaOverview || ''}\nDONTs: ${c.cultureRules?.donts?.join('; ') || ''}`;
      } else {
        sections.push('Full Profile Summary');
        sectionText += `- Capital: ${c.capital || 'N/A'}\n- Quick Facts: ${JSON.stringify(c.quickFacts || {})}\n- History: ${c.culture?.history || ''}\n- Etiquette: ${c.etiquette?.greetings || ''}\n- Food: ${c.food?.traditionalDishes?.map(d => d.name).join(', ') || ''}\n- Language: ${c.quickFacts?.language || ''}\n- Study: ${c.studyAbroad?.topUniversities?.join(', ') || ''}\n- Work: ${c.workingAbroad?.keyIndustries?.join(', ') || ''}\n- Facts: ${c.interestingFacts?.join('; ') || ''}`;
      }

      return sectionText;
    }).join('\n\n---\n\n');
  }

  return {
    found,
    names,
    ids,
    sections: Array.from(new Set(sections)),
    text: formattedContext
  };
};

/**
 * Handle Local Data First Static Fact Queries (NO DB LOAD)
 */
export const handleMongoDBStaticFact = async (countryNames, query) => {
  if (!countryNames || countryNames.length === 0) return null;
  const primaryCountry = countryNames[0];

  const c = countriesData.find(cd => cd.name.toLowerCase() === primaryCountry.toLowerCase() || (cd.id && cd.id.toLowerCase() === primaryCountry.toLowerCase()));
  if (!c) return null;

  const lower = query.toLowerCase();

  if (lower.includes('capital')) {
    return `The capital of **${c.name}** is **${c.capital || c.quickFacts?.capital || 'N/A'}**.`;
  }
  if (lower.includes('population')) {
    return `The population of **${c.name}** is approximately **${c.quickFacts?.population || 'N/A'}**.`;
  }
  if (lower.includes('currency')) {
    return `The official currency of **${c.name}** is the **${c.quickFacts?.currency || 'N/A'}**.`;
  }
  if (lower.includes('climate')) {
    return `The climate in **${c.name}** is **${c.quickFacts?.climate || 'N/A'}**.`;
  }
  if (lower.includes('language')) {
    return `Regarding language in **${c.name}**:\n${c.language?.context || c.quickFacts?.language || 'Official languages spoken nationwide.'}`;
  }

  return null;
};

/**
 * Phase 3 Full Reasoning Pipeline with In-Memory Dataset
 */
export const generateCulturalResponse = async (query, userPreferences = {}, history = []) => {
  const modelName = getSelectedModel();

  // STEP 1 Diagnostic Log
  const { intent, topic } = detectIntentAndTopic(query);
  const targetCountries = await extractTargetCountries(query, history);
  const persona = detectUserPersona(query, history);

  console.log(`
====================
STEP 1
====================
Incoming query: "${query}"
Detected intent: ${intent} (Topic: ${topic})
Detected country: ${targetCountries.join(', ') || 'None'}
Conversation history length: ${history.length}`);

  // STEP 2 Diagnostic Log
  const mongoData = await getSelectiveMongoDBContext(targetCountries, topic, intent);

  console.log(`
====================
STEP 2
====================
Was Country dataset match found?: ${mongoData.found ? 'YES' : 'NO'}
Country name: ${mongoData.names.join(', ') || 'None'}
Country id: ${mongoData.ids.join(', ') || 'N/A'}
Sections retrieved: ${mongoData.sections.join(', ') || 'None'}`);

  // 1. LOCAL DATA FIRST FOR STATIC FACTS
  if (intent === 'static_fact' && targetCountries.length > 0) {
    const staticResult = await handleMongoDBStaticFact(targetCountries, query);
    if (staticResult) {
      console.log(`
====================
STEP 3
====================
Attempting Gemini request?: NO
Reason: Static fact answered directly from local in-memory dataset

====================
STEP 7
====================
Final Source: Local Dataset`);

      return {
        reply: staticResult,
        source: 'mongo',
        reason: null,
        retryAfter: null,
        model: modelName,
        country: targetCountries,
        intent,
        persona
      };
    }
  }

  // 2. RESPONSE CACHE CHECK
  const cacheKey = aiCache.generateKey(`${targetCountries.join('-')}:${persona}`, intent, query);
  const cachedResponse = aiCache.get(cacheKey);

  if (cachedResponse) {
    console.log(`
====================
STEP 3
====================
Attempting Gemini request?: NO
Reason: Response retrieved from in-memory Response Cache (TTL: 10m)

====================
STEP 7
====================
Final Source: Cache`);

    return {
      reply: cachedResponse,
      source: 'cache',
      reason: null,
      retryAfter: null,
      model: modelName,
      country: targetCountries,
      intent,
      persona
    };
  }

  // 3. GEMINI REASONING
  const geminiResult = await generateGeminiResponse(query, mongoData.text, history, persona, intent, topic, mongoData.sections);

  if (geminiResult.success && geminiResult.reply && geminiResult.reply.trim()) {
    const validation = validateResponseQuality(geminiResult.reply, intent, topic, persona);
    const finalReply = validation.cleanedText;

    aiCache.set(cacheKey, finalReply);

    console.log(`
====================
STEP 7
====================
Final Source: Gemini`);

    return {
      reply: finalReply,
      source: 'gemini',
      reason: null,
      retryAfter: null,
      model: modelName,
      country: targetCountries,
      intent,
      persona
    };
  }

  // 4. SECONDARY EMERGENCY FALLBACK GENERATOR
  const fallbackReasonStr = geminiResult.reason || 'Gemini API Unavailable';

  console.log(`
====================
STEP 6
====================
WHY FALLBACK WAS CHOSEN
Fallback Reason: ${fallbackReasonStr}`);

  const fallbackBody = generateFallbackBody(query, intent, topic, targetCountries, persona);
  const fallbackNotice = "I'm unable to access some live information right now, but I can still provide a helpful answer.";
  const fullFallbackReply = `${fallbackNotice}\n\n${fallbackBody}`;

  console.log(`
====================
STEP 7
====================
Final Source: Fallback`);

  return {
    reply: fullFallbackReply,
    source: 'fallback',
    reason: fallbackReasonStr,
    retryAfter: geminiResult.retryAfter || 55,
    model: modelName,
    country: targetCountries,
    intent,
    persona
  };
};

/**
 * Clean natural fallback generator
 */
const generateFallbackBody = (query, intent, topic, targetCountries, persona = 'General') => {
  const primaryCountry = targetCountries.length > 0 ? targetCountries[0] : 'Japan';

  if (topic === 'food') {
    return `Regarding cuisine in **${primaryCountry}**:

Famous local dishes highlight fresh regional ingredients and culinary traditions. Observing local dining customs enriches the meal experience.

If you'd like, feel free to ask about specific dining etiquette, popular regional meals, or dietary options in ${primaryCountry}!`;
  }

  if (topic === 'study') {
    return `Regarding education in **${primaryCountry}**:

Top universities in ${primaryCountry} offer high academic standards and international degree programs. Admission guidelines and semester tuition fees vary by institution.

*Requirements and regulations may change over time. Check official university portals before making final decisions.*`;
  }

  if (topic === 'jobs') {
    return `Regarding work and employment in **${primaryCountry}**:

Major industries offer career opportunities for skilled professionals in technology, engineering, and healthcare. Work culture emphasizes teamwork and professional standards.

*Requirements and regulations regarding work permits and visas may change over time. Check official government portals before making arrangements.*`;
  }

  return `Regarding **${primaryCountry}**:

Here is practical guidance for your request:
* **Culture & Customs**: Respectful observation of local customs creates positive social connections.
* **Travel Advice**: Using official transport networks ensures a smooth visit.

*Requirements and regulations may change over time. Please verify details with official government portals before finalizing plans.*`;
};
