import { countriesData } from '../config/countriesData.js';

// @desc    Get all countries (with filters)
// @route   GET /api/countries
// @access  Public
export const getCountries = async (req, res) => {
  try {
    const { region, search, tag } = req.query;
    let filtered = [...countriesData];

    // Apply Region Filter
    if (region && region !== 'All') {
      filtered = filtered.filter(c => c.region && c.region.toLowerCase() === region.toLowerCase());
    }

    // Apply Tag Filter
    if (tag) {
      filtered = filtered.filter(c => c.tags && c.tags.some(t => t.toLowerCase() === tag.toLowerCase()));
    }

    // Apply Search Filter (matches name, capital, region, description, tags, searchKeywords, or values)
    if (search && search.trim()) {
      const q = search.toLowerCase().trim();
      filtered = filtered.filter(c => {
        const matchName = c.name && c.name.toLowerCase().includes(q);
        const matchCapital = c.capital && c.capital.toLowerCase().includes(q);
        const matchRegion = c.region && c.region.toLowerCase().includes(q);
        const matchDesc = c.description && c.description.toLowerCase().includes(q);
        const matchTags = c.tags && c.tags.some(t => t.toLowerCase().includes(q));
        const matchKeywords = c.searchKeywords && c.searchKeywords.some(k => k.toLowerCase().includes(q));
        return matchName || matchCapital || matchRegion || matchDesc || matchTags || matchKeywords;
      });
    }

    res.json({ success: true, count: filtered.length, countries: filtered });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Get single country details by string ID or Name
// @route   GET /api/countries/:id
// @access  Public
export const getCountryById = async (req, res) => {
  try {
    const idParam = req.params.id.toLowerCase();

    const country = countriesData.find(c =>
      (c.id && c.id.toLowerCase() === idParam) ||
      (c.name && c.name.toLowerCase() === idParam)
    );

    if (country) {
      res.json({ success: true, country });
    } else {
      res.status(404).json({ success: false, message: 'Country not found in local dataset' });
    }
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Compare two countries
// @route   GET /api/compare
// @access  Public
export const compareCountries = async (req, res) => {
  try {
    const { countryAId, countryBId } = req.query;

    if (!countryAId || !countryBId) {
      return res.status(400).json({ success: false, message: 'Please provide both countryAId and countryBId parameters' });
    }

    const findCountry = (idVal) => {
      const target = String(idVal).toLowerCase();
      return countriesData.find(c =>
        (c.id && c.id.toLowerCase() === target) ||
        (c.name && c.name.toLowerCase() === target)
      );
    };

    const countryA = findCountry(countryAId);
    const countryB = findCountry(countryBId);

    if (!countryA || !countryB) {
      return res.status(404).json({ success: false, message: 'One or both countries not found in local dataset' });
    }

    res.json({
      success: true,
      countryA: {
        id: countryA.id || countryA.name,
        name: countryA.name,
        code: countryA.code,
        region: countryA.region,
        values: countryA.culture?.values || [],
        greetings: countryA.etiquette?.greetings || '',
        communication: countryA.etiquette?.communicationStyle || '',
        dining: countryA.etiquette?.diningManners || '',
        workplace: countryA.etiquette?.workplaceBehavior || '',
        public: countryA.etiquette?.publicBehavior || '',
        dos: countryA.cultureRules?.dos || [],
        donts: countryA.cultureRules?.donts || [],
        eatingHabits: countryA.food?.eatingHabits || '',
        foodEtiquette: countryA.food?.foodEtiquette || ''
      },
      countryB: {
        id: countryB.id || countryB.name,
        name: countryB.name,
        code: countryB.code,
        region: countryB.region,
        values: countryB.culture?.values || [],
        greetings: countryB.etiquette?.greetings || '',
        communication: countryB.etiquette?.communicationStyle || '',
        dining: countryB.etiquette?.diningManners || '',
        workplace: countryB.etiquette?.workplaceBehavior || '',
        public: countryB.etiquette?.publicBehavior || '',
        dos: countryB.cultureRules?.dos || [],
        donts: countryB.cultureRules?.donts || [],
        eatingHabits: countryB.food?.eatingHabits || '',
        foodEtiquette: countryB.food?.foodEtiquette || ''
      }
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};
