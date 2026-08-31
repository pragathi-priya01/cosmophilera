// @ts-ignore
import { countriesData } from '../../../server/config/seedData.js';

export interface CountryData {
  id?: string;
  _id?: string;
  name: string;
  code: string;
  capital: string;
  region: 'Asia' | 'Europe' | 'North America' | 'South America' | 'Africa' | 'Middle East' | 'Oceania';
  description: string;
  tags: string[];
  searchKeywords: string[];
  image?: string;
  heroImages: string[];
  quickFacts: {
    capital: string;
    population: string | number;
    language: string;
    currency: string;
    climate: string;
    costOfLiving: string;
    safetyRating: string;
    visaOverview: string;
  };
  culture: {
    history: string;
    values: string[];
    lifestyle: string;
    socialMindset: string;
  };
  traditions: string[];
  etiquette: {
    greetings: string;
    communicationStyle: string;
    diningManners: string;
    workplaceBehavior: string;
    publicBehavior: string;
  };
  cultureRules: {
    dos: string[];
    donts: string[];
  };
  food: {
    traditionalDishes: Array<{
      name: string;
      description: string;
      image: string;
    }>;
    eatingHabits: string;
    foodEtiquette: string;
  };
  festivals: Array<{
    name: string;
    origin?: string;
    meaning?: string;
    celebrationStyle?: string;
  }>;
  travelGuide: {
    topAttractions: string[];
    hiddenGems: string[];
    safetyTips: string[];
  };
  studyAbroad: {
    topUniversities: string[];
    studentLife: string;
  };
  workingAbroad: {
    workCulture: string;
    keyIndustries: string[];
    averageSalaryNote: string;
  };
  language: {
    context: string;
    phrases: Array<{
      phrase: string;
      translation: string;
      pronunciation: string;
      whenToUse: string;
    }>;
  };
  interestingFacts: string[];
}

export const ALL_COUNTRIES: CountryData[] = countriesData as CountryData[];

/**
 * Format population gracefully (supports strings like '~124 million' or raw numbers)
 */
export const formatPopulation = (pop?: string | number): string => {
  if (!pop) return "N/A";
  if (typeof pop === "number") {
    if (pop >= 1000000000) {
      const b = (pop / 1000000000).toFixed(2);
      return `~${b.endsWith(".00") ? Math.round(pop / 1000000000) : b} billion`;
    }
    if (pop >= 1000000) {
      const m = (pop / 1000000).toFixed(1);
      return `~${m.endsWith(".0") ? Math.round(pop / 1000000) : m} million`;
    }
    return `~${pop.toLocaleString()}`;
  }
  const str = String(pop).trim();
  if (str.startsWith("~")) return str;
  return `~${str}`;
};

/**
 * Robust, crash-proof smart search and filtering utility
 */
export const getFilteredCountries = (
  countries: CountryData[],
  searchTerm: string,
  selectedRegion: string = "All",
  selectedTags: string[] = []
): CountryData[] => {
  if (!Array.isArray(countries)) return [];

  const query = searchTerm?.trim()?.toLowerCase() || "";

  return countries.filter((c) => {
    if (!c) return false;

    // 1. Region Filter
    if (selectedRegion && selectedRegion !== "All") {
      if (c.region?.toLowerCase() !== selectedRegion.toLowerCase()) {
        return false;
      }
    }

    // 2. Tags Filter (Combinable - match all selected tags)
    if (selectedTags && selectedTags.length > 0) {
      const countryTags = (c.tags || []).map((t) => t?.toLowerCase());
      const hasAllTags = selectedTags.every((tag) =>
        countryTags.includes(tag?.toLowerCase())
      );
      if (!hasAllTags) return false;
    }

    // 3. Smart Search Query Matching
    if (!query) return true;

    const nameMatch = c.name?.toLowerCase().includes(query) ?? false;
    const capitalMatch = c.capital?.toLowerCase().includes(query) ?? false;
    const codeMatch = c.code?.toLowerCase().includes(query) ?? false;
    const descMatch = c.description?.toLowerCase().includes(query) ?? false;
    const regionMatch = c.region?.toLowerCase().includes(query) ?? false;

    const keywordMatch = (c.searchKeywords || []).some((k) =>
      k?.toLowerCase().includes(query)
    );
    const tagMatch = (c.tags || []).some((t) =>
      t?.toLowerCase().includes(query)
    );
    const dishMatch = (c.food?.traditionalDishes || []).some((d) =>
      d.name?.toLowerCase().includes(query)
    );
    const festivalMatch = (c.festivals || []).some((f) =>
      f.name?.toLowerCase().includes(query)
    );
    const attractionMatch = (c.travelGuide?.topAttractions || []).some((a) =>
      a?.toLowerCase().includes(query)
    );

    return (
      nameMatch ||
      capitalMatch ||
      codeMatch ||
      descMatch ||
      regionMatch ||
      keywordMatch ||
      tagMatch ||
      dishMatch ||
      festivalMatch ||
      attractionMatch
    );
  });
};
