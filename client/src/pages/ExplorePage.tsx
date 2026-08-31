import React, { useState, useEffect, useMemo, useRef } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "../api/axios";
import { motion, AnimatePresence } from "framer-motion";
import {
  Search,
  Globe,
  Heart,
  X,
  Compass,
  MapPin,
  SlidersHorizontal,
  ChevronRight,
  ArrowRight,
} from "lucide-react";
import { useAuth } from "../context/AuthContext";
import { getFilteredCountries, ALL_COUNTRIES } from "../data/countriesData";
import type { CountryData } from "../data/countriesData";

// Helper tag icons
const getTagIcon = (tag: string) => {
  switch (tag) {
    case "History": return "🏯";
    case "Food": return "🍣";
    case "Work": return "💼";
    case "Study": return "🎓";
    case "Technology": return "⚡";
    case "Nature": return "🌲";
    case "Beaches": return "🏖️";
    case "Adventure": return "🏔️";
    case "Luxury": return "✨";
    case "Budget Friendly": return "💰";
    case "Safest": return "🛡️";
    case "Festivals": return "🎉";
    case "Culture": return "🎭";
    default: return "📌";
  }
};

const DEFAULT_FALLBACK_IMAGE = "https://images.unsplash.com/photo-1488646953014-85cb44e25828?q=80&w=800";

const ExplorePage: React.FC = () => {
  const navigate = useNavigate();
  const { user, toggleSaveCountry } = useAuth();
  const [dbCountries, setDbCountries] = useState<CountryData[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [searchTerm, setSearchTerm] = useState<string>("");
  const [selectedRegion, setSelectedRegion] = useState<string>("All");
  const [selectedTags, setSelectedTags] = useState<string[]>([]);
  const [showTagFilters, setShowTagFilters] = useState<boolean>(false);

  // Guest favorites state stored in localStorage
  const [guestFavorites, setGuestFavorites] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem("rexplore_guest_favorites");
      return saved ? JSON.parse(saved) : [];
    } catch (e) {
      return [];
    }
  });

  // Autocomplete search state
  const [showSuggestions, setShowSuggestions] = useState<boolean>(false);
  const [focusedSuggestionIdx, setFocusedSuggestionIdx] = useState<number>(-1);
  const searchContainerRef = useRef<HTMLDivElement>(null);

  // Store randomly selected image index per country for visual freshness
  const [imageIndices, setImageIndices] = useState<Record<string, number>>({});

  const regions = [
    "All",
    "Asia",
    "Europe",
    "North America",
    "South America",
    "Africa",
    "Oceania",
  ];

  const availableTags = [
    "History",
    "Food",
    "Work",
    "Study",
    "Technology",
    "Nature",
    "Beaches",
    "Adventure",
    "Luxury",
    "Budget Friendly",
    "Safest",
    "Festivals",
    "Culture",
  ];

  // Fetch countries strictly from backend API (MongoDB single source of truth)
  const fetchCountries = async () => {
    try {
      setLoading(true);
      const res = await axios.get("/countries");
      if (res.data && res.data.success && Array.isArray(res.data.countries)) {
        setDbCountries(res.data.countries);
      } else {
        setDbCountries(ALL_COUNTRIES);
      }
    } catch (error) {
      console.error("Error fetching countries from backend API:", error);
      setDbCountries(ALL_COUNTRIES);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCountries();
  }, []);

  const activeCountriesList = useMemo(() => {
    return dbCountries.length > 0 ? dbCountries : ALL_COUNTRIES;
  }, [dbCountries]);

  useEffect(() => {
    const indices: Record<string, number> = {};
    activeCountriesList.forEach((c) => {
      const imgArray = c.heroImages && c.heroImages.length > 0 ? c.heroImages : [c.image || DEFAULT_FALLBACK_IMAGE];
      const key = c._id || c.id || c.name;
      indices[key] = Math.floor(Math.random() * imgArray.length);
    });
    setImageIndices(indices);
  }, [activeCountriesList]);

  // Compute filtered countries for grid with 100% crash-proof safety
  const filteredCountries = useMemo(() => {
    return getFilteredCountries(activeCountriesList, searchTerm, selectedRegion, selectedTags);
  }, [activeCountriesList, searchTerm, selectedRegion, selectedTags]);

  // Compute autocomplete suggestions while typing (100% null-safe with high contrast display)
  const autocompleteSuggestions = useMemo(() => {
    if (!searchTerm?.trim()) return [];
    const term = searchTerm.trim().toLowerCase();
    return activeCountriesList.filter((c) => {
      if (!c) return false;
      const nameMatch = c.name?.toLowerCase().includes(term) ?? false;
      const capitalMatch = c.capital?.toLowerCase().includes(term) ?? false;
      const codeMatch = c.code?.toLowerCase().includes(term) ?? false;
      const regionMatch = c.region?.toLowerCase().includes(term) ?? false;
      const keywordMatch = (c.searchKeywords || []).some((k) => k?.toLowerCase().includes(term));
      return nameMatch || capitalMatch || codeMatch || regionMatch || keywordMatch;
    }).slice(0, 7);
  }, [activeCountriesList, searchTerm]);

  // Click outside listener for autocomplete dropdown
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (searchContainerRef.current && !searchContainerRef.current.contains(event.target as Node)) {
        setShowSuggestions(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  const handleSelectCountry = (countryKey: string) => {
    setShowSuggestions(false);
    navigate(`/explore/${countryKey}`);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (!showSuggestions || autocompleteSuggestions.length === 0) return;

    if (e.key === "ArrowDown") {
      e.preventDefault();
      setFocusedSuggestionIdx((prev) => (prev + 1) % autocompleteSuggestions.length);
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setFocusedSuggestionIdx((prev) => (prev - 1 + autocompleteSuggestions.length) % autocompleteSuggestions.length);
    } else if (e.key === "Enter") {
      e.preventDefault();
      if (focusedSuggestionIdx >= 0 && focusedSuggestionIdx < autocompleteSuggestions.length) {
        const target = autocompleteSuggestions[focusedSuggestionIdx];
        handleSelectCountry(target._id || target.id || target.name);
      } else if (autocompleteSuggestions.length > 0) {
        const target = autocompleteSuggestions[0];
        handleSelectCountry(target._id || target.id || target.name);
      }
    } else if (e.key === "Escape") {
      setShowSuggestions(false);
    }
  };

  const toggleTag = (tag: string) => {
    if (selectedTags.includes(tag)) {
      setSelectedTags(selectedTags.filter((t) => t !== tag));
    } else {
      setSelectedTags([...selectedTags, tag]);
    }
  };

  const clearAllFilters = () => {
    setSearchTerm("");
    setSelectedRegion("All");
    setSelectedTags([]);
    setShowSuggestions(false);
  };

  // Dual-mode Favorites (Supports authenticated users AND guest localStorage)
  const isFavorited = (countryId: string, countryName?: string, countryCode?: string) => {
    if (user && user.savedCountries) {
      return user.savedCountries.some(
        (c: any) =>
          c._id === countryId ||
          c.id === countryId ||
          c === countryId ||
          (countryName && c.name?.toLowerCase() === countryName.toLowerCase()) ||
          (countryCode && c.code?.toLowerCase() === countryCode.toLowerCase())
      );
    }
    return guestFavorites.some(
      (fav) =>
        fav === countryId ||
        (countryName && fav.toLowerCase() === countryName.toLowerCase()) ||
        (countryCode && fav.toLowerCase() === countryCode.toLowerCase())
    );
  };

  const handleFavoriteClick = async (e: React.MouseEvent, countryId: string, countryName?: string) => {
    e.preventDefault();
    e.stopPropagation();

    if (user) {
      await toggleSaveCountry(countryId);
    } else {
      const key = countryId || countryName || "";
      let updated: string[];
      if (guestFavorites.includes(key)) {
        updated = guestFavorites.filter((id) => id !== key);
      } else {
        updated = [...guestFavorites, key];
      }
      setGuestFavorites(updated);
      try {
        localStorage.setItem("rexplore_guest_favorites", JSON.stringify(updated));
      } catch (err) {
        console.error("Error saving guest favorites:", err);
      }
    }
  };

  const handleImageError = (countryKey: string, currentIdx: number, imgCount: number, event: React.SyntheticEvent<HTMLImageElement, Event>) => {
    if (imgCount <= 1) {
      event.currentTarget.src = DEFAULT_FALLBACK_IMAGE;
      return;
    }
    const nextIdx = (currentIdx + 1) % imgCount;
    setImageIndices((prev) => ({ ...prev, [countryKey]: nextIdx }));
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 flex-grow relative">
      {/* Ambient background glows */}
      <div className="absolute top-10 right-10 w-96 h-96 bg-accentGold/5 rounded-full filter blur-[120px] pointer-events-none"></div>
      <div className="absolute bottom-20 left-10 w-96 h-96 bg-accentEmerald/5 rounded-full filter blur-[120px] pointer-events-none"></div>

      {/* Header Banner - Clean & Minimal */}
      <div className="mb-10 space-y-4 text-center sm:text-left relative z-10">
        <div className="inline-flex items-center space-x-2 bg-white/5 border border-white/10 px-3.5 py-1.5 rounded-full text-xs font-semibold text-accentGold tracking-wider uppercase">
          <Compass className="h-4 w-4 animate-spin-slow" />
          <span>Cultural & Destination Intelligence</span>
        </div>
        <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight font-sans text-white">
          Explore World <span className="bg-clip-text text-transparent bg-gradient-to-r from-accentGold via-amber-300 to-accentGold-light">Destinations</span>
        </h1>
        <p className="text-sm sm:text-base text-gray-300 max-w-2xl font-light leading-relaxed">
          Discover {activeCountriesList.length} global destinations powered by MongoDB. Explore cultural heritage, top attractions, culinary customs, study abroad, and work culture worldwide.
        </p>
      </div>

      {/* Search and Filter Bar with Autocomplete */}
      <div className="mb-8 space-y-4 relative z-20">
        <div className="glass-panel p-4 rounded-2xl border border-white/10 shadow-xl flex flex-col lg:flex-row items-center justify-between gap-4">
          
          {/* Autocomplete Search Container */}
          <div ref={searchContainerRef} className="relative w-full lg:w-96">
            <span className="absolute inset-y-0 left-0 pl-3.5 flex items-center text-accentGold pointer-events-none z-10">
              <Search className="h-4 w-4" />
            </span>
            <input
              type="text"
              value={searchTerm}
              onFocus={() => setShowSuggestions(true)}
              onChange={(e) => {
                setSearchTerm(e.target.value);
                setShowSuggestions(true);
                setFocusedSuggestionIdx(-1);
              }}
              onKeyDown={handleKeyDown}
              placeholder="Search country, capital, landmark ('Japan', 'Paris')..."
              className="w-full pl-10 pr-10 py-3 bg-darkBg/90 border border-white/10 rounded-xl text-xs sm:text-sm focus:outline-none focus:border-accentGold transition-colors text-white shadow-inner"
            />
            {searchTerm && (
              <button
                onClick={() => {
                  setSearchTerm("");
                  setShowSuggestions(false);
                }}
                className="absolute inset-y-0 right-0 pr-3 flex items-center text-gray-400 hover:text-white z-10"
              >
                <X className="h-4 w-4" />
              </button>
            )}

            {/* Autocomplete Suggestions Dropdown Popup (High Contrast & Clear Typography) */}
            <AnimatePresence>
              {showSuggestions && autocompleteSuggestions.length > 0 && (
                <motion.div
                  initial={{ opacity: 0, y: 5 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 5 }}
                  transition={{ duration: 0.15 }}
                  className="absolute left-0 right-0 top-full mt-2 bg-slate-900/98 backdrop-blur-2xl border-2 border-accentGold/40 rounded-2xl shadow-2xl overflow-hidden z-50 divide-y divide-white/10"
                >
                  <div className="px-4 py-2 text-[11px] font-bold uppercase tracking-wider text-accentGold bg-black/40 flex justify-between items-center">
                    <span>Country Suggestions</span>
                    <span className="text-gray-300 font-normal">Use ↑ ↓ & Enter</span>
                  </div>

                  {autocompleteSuggestions.map((country, idx) => {
                    const countryKey = country._id || country.id || country.name;
                    const heroImg = (country.heroImages && country.heroImages[0]) || country.image || DEFAULT_FALLBACK_IMAGE;
                    const isFocused = idx === focusedSuggestionIdx;

                    return (
                      <div
                        key={countryKey}
                        onClick={() => handleSelectCountry(countryKey)}
                        onMouseEnter={() => setFocusedSuggestionIdx(idx)}
                        className={`flex items-center space-x-3.5 p-3.5 transition-colors cursor-pointer ${
                          isFocused ? "bg-accentGold/25 border-l-4 border-accentGold" : "hover:bg-white/10"
                        }`}
                      >
                        {/* Representative Thumbnail */}
                        <div className="w-12 h-12 rounded-xl overflow-hidden shrink-0 border border-white/20 bg-darkBg shadow-md">
                          <img
                            src={heroImg}
                            alt={country.name}
                            className="w-full h-full object-cover"
                            onError={(e) => {
                              (e.target as HTMLImageElement).src = DEFAULT_FALLBACK_IMAGE;
                            }}
                          />
                        </div>

                        {/* Country Info: Name, Capital, Region */}
                        <div className="flex-grow min-w-0 space-y-0.5">
                          <div className="flex items-center justify-between">
                            <h4 className="text-sm font-bold text-white truncate">{country.name}</h4>
                            <span className="text-[10px] font-extrabold text-accentGold bg-accentGold/20 px-2 py-0.5 rounded-md border border-accentGold/40 shrink-0 ml-2">
                              {country.region}
                            </span>
                          </div>
                          <p className="text-xs text-amber-300/90 font-medium truncate flex items-center space-x-1">
                            <MapPin className="h-3 w-3 text-accentGold shrink-0" />
                            <span>Capital: <strong className="text-white">{country.capital || 'N/A'}</strong></span>
                          </p>
                        </div>

                        <ChevronRight className="h-4 w-4 text-gray-300 shrink-0" />
                      </div>
                    );
                  })}
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Region Filter Chips */}
          <div className="flex items-center overflow-x-auto w-full lg:w-auto space-x-1.5 pb-2 lg:pb-0 scrollbar-none">
            {regions.map((reg) => (
              <button
                key={reg}
                onClick={() => setSelectedRegion(reg)}
                className={`px-3.5 py-2 rounded-xl text-xs font-semibold border transition-all shrink-0 cursor-pointer ${
                  selectedRegion === reg
                    ? "border-accentGold bg-accentGold/15 text-accentGold shadow-glow-gold"
                    : "border-white/5 bg-darkBg/60 text-gray-400 hover:text-white hover:border-white/10"
                }`}
              >
                {reg}
              </button>
            ))}
          </div>

          {/* Tag Filter Toggle Button */}
          <button
            onClick={() => setShowTagFilters(!showTagFilters)}
            className={`flex items-center space-x-2 px-4 py-2.5 rounded-xl text-xs font-semibold border transition-all cursor-pointer ${
              selectedTags.length > 0 || showTagFilters
                ? "border-accentGold bg-accentGold text-darkBg shadow-glow-gold"
                : "border-white/10 bg-white/5 text-gray-300 hover:text-white"
            }`}
          >
            <SlidersHorizontal className="h-4 w-4" />
            <span>Filter Tags ({selectedTags.length})</span>
          </button>
        </div>

        {/* Tag Filters Panel */}
        <AnimatePresence>
          {showTagFilters && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="glass-panel p-4 rounded-2xl border border-white/10 space-y-3 overflow-hidden"
            >
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-accentGold uppercase tracking-wider">
                  Select Combinable Categories
                </span>
                {selectedTags.length > 0 && (
                  <button
                    onClick={() => setSelectedTags([])}
                    className="text-[10px] text-gray-400 hover:text-white underline uppercase font-bold"
                  >
                    Clear Categories
                  </button>
                )}
              </div>
              <div className="flex flex-wrap gap-2">
                {availableTags.map((tag) => {
                  const selected = selectedTags.includes(tag);
                  return (
                    <button
                      key={tag}
                      onClick={() => toggleTag(tag)}
                      className={`flex items-center space-x-1.5 px-3 py-1.5 rounded-xl text-xs font-medium border transition-all cursor-pointer ${
                        selected
                          ? "border-accentGold bg-accentGold/20 text-accentGold font-bold shadow-glow-gold"
                          : "border-white/5 bg-darkBg/60 text-gray-400 hover:text-white hover:border-white/10"
                      }`}
                    >
                      <span>{getTagIcon(tag)}</span>
                      <span>{tag}</span>
                    </button>
                  );
                })}
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Active Filters Bar */}
        {(selectedRegion !== "All" || selectedTags.length > 0 || searchTerm) && (
          <div className="flex flex-wrap items-center gap-2 pt-2 text-xs">
            <span className="text-gray-400">Active Filters:</span>
            {selectedRegion !== "All" && (
              <span className="bg-accentGold/10 text-accentGold border border-accentGold/20 px-2.5 py-1 rounded-lg flex items-center space-x-1">
                <span>Region: {selectedRegion}</span>
                <X className="h-3 w-3 cursor-pointer" onClick={() => setSelectedRegion("All")} />
              </span>
            )}
            {searchTerm && (
              <span className="bg-accentGold/10 text-accentGold border border-accentGold/20 px-2.5 py-1 rounded-lg flex items-center space-x-1">
                <span>Search: "{searchTerm}"</span>
                <X className="h-3 w-3 cursor-pointer" onClick={() => setSearchTerm("")} />
              </span>
            )}
            {selectedTags.map((t) => (
              <span key={t} className="bg-accentEmerald/10 text-accentEmerald border border-accentEmerald/20 px-2.5 py-1 rounded-lg flex items-center space-x-1">
                <span>{t}</span>
                <X className="h-3 w-3 cursor-pointer" onClick={() => toggleTag(t)} />
              </span>
            ))}
            <button
              onClick={clearAllFilters}
              className="text-[11px] text-red-400 hover:underline font-semibold ml-2"
            >
              Reset All
            </button>
            <span className="ml-auto text-xs text-gray-400 font-semibold">
              Showing <strong className="text-white">{filteredCountries.length}</strong> of {activeCountriesList.length} destinations
            </span>
          </div>
        )}
      </div>

      {/* Main Country Grid */}
      {loading ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {[1, 2, 3, 4, 5, 6].map((i) => (
            <div
              key={i}
              className="glass-panel h-84 rounded-3xl overflow-hidden border border-white/5 p-4 flex flex-col space-y-4"
            >
              <div className="h-44 w-full rounded-2xl shimmer"></div>
              <div className="h-5 w-1/3 rounded shimmer"></div>
              <div className="h-4 w-2/3 rounded shimmer"></div>
              <div className="h-4 w-full rounded shimmer"></div>
            </div>
          ))}
        </div>
      ) : filteredCountries.length === 0 ? (
        <div className="text-center py-20 glass-panel rounded-3xl border border-white/5 max-w-xl mx-auto space-y-4">
          <Globe className="h-12 w-12 text-accentGold mx-auto animate-pulse" />
          <h3 className="text-lg font-bold text-white">No matching destinations found</h3>
          <p className="text-xs text-gray-400 px-4">
            Try adjusting your search keywords, selecting another region, or clearing active filters.
          </p>
          <button
            onClick={clearAllFilters}
            className="inline-flex px-5 py-2.5 bg-accentGold text-darkBg rounded-xl text-xs font-bold shadow-glow-gold hover:scale-105 transition-all cursor-pointer"
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredCountries.map((country, index) => {
            const key = country._id || country.id || country.name;
            const heroImgs = country.heroImages && country.heroImages.length > 0 ? country.heroImages : [country.image || DEFAULT_FALLBACK_IMAGE];
            const currentImgIdx = imageIndices[key] !== undefined ? imageIndices[key] : 0;
            const activeHeroImg = heroImgs[currentImgIdx % heroImgs.length] || DEFAULT_FALLBACK_IMAGE;

            const favorited = isFavorited(country._id || country.id || country.name, country.name, country.code);

            return (
              <motion.div
                key={key}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: Math.min(index * 0.03, 0.3), duration: 0.3 }}
              >
                <Link
                  to={`/explore/${key}`}
                  className="block group glass-panel rounded-3xl overflow-hidden border border-white/10 hover:border-accentGold/40 transition-all duration-300 hover:-translate-y-1.5 hover:shadow-glow-gold relative flex flex-col h-full"
                >
                  {/* High Quality Representative Hero Image */}
                  <div className="relative h-48 overflow-hidden bg-darkBg/90">
                    <img
                      src={activeHeroImg}
                      alt={country.name}
                      loading="lazy"
                      onError={(e) => handleImageError(key, currentImgIdx, heroImgs.length, e)}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 ease-out"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-darkBg via-darkBg/30 to-transparent"></div>

                    {/* Capital Location Badge Overlay */}
                    <div className="absolute top-3 left-3 flex items-center space-x-1.5 bg-darkBg/80 backdrop-blur-md px-3 py-1 rounded-xl text-[11px] font-bold text-accentGold border border-accentGold/20 shadow-md">
                      <MapPin className="h-3 w-3 text-accentGold shrink-0" />
                      <span>{country.capital || 'Capital'}</span>
                    </div>

                    {/* Country Code Pill */}
                    <span className="absolute top-3 right-12 bg-darkBg/80 backdrop-blur-md px-2.5 py-1 rounded-xl text-[10px] font-extrabold text-gray-300 border border-white/10">
                      {country.code}
                    </span>

                    {/* Save Favorite Button (Restored for both Auth & Guest users) */}
                    <button
                      onClick={(e) => handleFavoriteClick(e, country._id || country.id || country.name, country.name)}
                      title={favorited ? "Remove from favorites" : "Add to favorites"}
                      className="absolute top-3 right-3 p-2 bg-darkBg/90 backdrop-blur-md rounded-full border border-white/20 text-gray-300 hover:text-red-500 transition-colors cursor-pointer z-10 shadow-lg"
                    >
                      <Heart
                        className={`h-4 w-4 ${
                          favorited ? "text-red-500 fill-current" : "text-gray-300 hover:text-red-400"
                        }`}
                      />
                    </button>
                  </div>

                  {/* Card Content Body */}
                  <div className="p-5 flex flex-col flex-grow justify-between space-y-3">
                    <div className="space-y-1.5">
                      <div className="flex items-center justify-between">
                        <span className="text-[10px] uppercase font-bold text-accentGold tracking-widest px-2 py-0.5 bg-accentGold/10 rounded-md border border-accentGold/20">
                          {country.region}
                        </span>
                        <div className="flex items-center text-xs font-semibold text-accentGold space-x-1 group-hover:translate-x-1 transition-transform">
                          <span>Explore</span>
                          <ArrowRight className="h-3.5 w-3.5" />
                        </div>
                      </div>
                      <h3 className="text-xl font-extrabold text-white group-hover:text-accentGold transition-colors tracking-wide">
                        {country.name}
                      </h3>
                      <p className="text-xs text-gray-300 font-light italic leading-relaxed line-clamp-2">
                        "{country.description}"
                      </p>
                    </div>

                    {/* Category Tags */}
                    <div className="pt-2 border-t border-white/5 flex flex-wrap gap-1.5">
                      {(country.tags || []).slice(0, 4).map((tag, tIdx) => (
                        <span
                          key={tIdx}
                          className="bg-white/5 border border-white/10 text-[10px] font-semibold text-gray-300 px-2.5 py-1 rounded-lg flex items-center space-x-1 group-hover:border-accentGold/20 transition-colors"
                        >
                          <span>{getTagIcon(tag)}</span>
                          <span>{tag}</span>
                        </span>
                      ))}
                    </div>
                  </div>
                </Link>
              </motion.div>
            );
          })}
        </div>
      )}
    </div>
  );
};

export default ExplorePage;
