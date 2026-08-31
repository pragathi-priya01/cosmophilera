import mongoose from 'mongoose';

const countrySchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'Country name is required'],
    unique: true,
    trim: true
  },
  code: {
    type: String,
    required: true,
    uppercase: true,
    trim: true
  },
  capital: { type: String },
  region: {
    type: String,
    required: [true, 'Region is required'],
    enum: ['Asia', 'Europe', 'North America', 'South America', 'Africa', 'Oceania', 'Middle East']
  },
  description: { type: String },
  image: { type: String },
  heroImages: [{ type: String }],
  tags: [{ type: String }],
  searchKeywords: [{ type: String }],
  quickFacts: {
    capital: String,
    population: String,
    language: String,
    currency: String,
    climate: String,
    costOfLiving: String,
    safetyRating: String,
    visaOverview: String
  },
  culture: {
    history: { type: String },
    values: [{ type: String }],
    lifestyle: { type: String },
    socialMindset: { type: String }
  },
  traditions: [{ type: String }],
  etiquette: {
    greetings: { type: String },
    communicationStyle: { type: String },
    diningManners: { type: String },
    workplaceBehavior: { type: String },
    publicBehavior: { type: String }
  },
  cultureRules: {
    dos: [{ type: String }],
    donts: [{ type: String }]
  },
  festivals: [{
    name: { type: String },
    origin: { type: String },
    meaning: { type: String },
    celebrationStyle: { type: String }
  }],
  food: {
    traditionalDishes: [{
      name: { type: String },
      description: { type: String },
      image: { type: String }
    }],
    eatingHabits: { type: String },
    foodEtiquette: { type: String }
  },
  travelGuide: {
    topAttractions: [{ type: String }],
    hiddenGems: [{ type: String }],
    safetyTips: [{ type: String }]
  },
  studyAbroad: {
    topUniversities: [{ type: String }],
    studentLife: { type: String }
  },
  workingAbroad: {
    workCulture: { type: String },
    keyIndustries: [{ type: String }],
    averageSalaryNote: { type: String }
  },
  language: {
    context: { type: String },
    phrases: [{
      phrase: { type: String },
      translation: { type: String },
      pronunciation: { type: String },
      meaning: { type: String },
      whenToUse: { type: String }
    }]
  },
  interestingFacts: [{ type: String }],
  createdAt: {
    type: Date,
    default: Date.now
  }
});

const Country = mongoose.model('Country', countrySchema);
export default Country;
