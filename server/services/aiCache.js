class AICache {
  constructor(defaultTTL = 600000) { // 10 minutes in ms
    this.cache = new Map();
    this.defaultTTL = defaultTTL;
  }

  normalizeQuery(query) {
    if (!query) return '';
    return query
      .toLowerCase()
      .trim()
      .replace(/[^\w\s]/gi, '') // remove punctuation
      .replace(/\s+/g, ' '); // collapse whitespace
  }

  generateKey(country = 'general', intent = 'specific', query = '') {
    const normCountry = Array.isArray(country) ? country.join('-').toLowerCase() : String(country).toLowerCase();
    const normQuery = this.normalizeQuery(query);
    return `${normCountry}:${intent}:${normQuery}`;
  }

  get(key) {
    const item = this.cache.get(key);
    if (!item) return null;

    if (Date.now() > item.expiresAt) {
      this.cache.delete(key);
      return null;
    }

    return item.value;
  }

  set(key, value, ttl = this.defaultTTL) {
    const expiresAt = Date.now() + ttl;
    this.cache.set(key, { value, expiresAt });
  }

  size() {
    // Purge expired items before reporting size
    const now = Date.now();
    for (const [key, item] of this.cache.entries()) {
      if (now > item.expiresAt) {
        this.cache.delete(key);
      }
    }
    return this.cache.size;
  }

  clear() {
    this.cache.clear();
  }
}

export const aiCache = new AICache();
