import React, { useState, useEffect, useMemo, useRef } from "react";
import axios from "../api/axios";
import { motion, AnimatePresence } from "framer-motion";
import {
  Columns,
  ArrowLeftRight,
  Check,
  X,
  Search,
  Globe,
  ChevronDown,
} from "lucide-react";
import { ALL_COUNTRIES } from "../data/countriesData";

interface CountryOption {
  _id: string;
  id?: string;
  name: string;
  code?: string;
  capital?: string;
  region?: string;
  image?: string;
  heroImages?: string[];
}

interface ComparedCountry {
  id: string;
  name: string;
  code: string;
  region: string;
  values: string[];
  greetings: string;
  communication: string;
  dining: string;
  workplace: string;
  public: string;
  dos: string[];
  donts: string[];
  eatingHabits: string;
  foodEtiquette: string;
}

// Custom Searchable Dark-Themed Dropdown Component
interface SearchableCountrySelectProps {
  label: string;
  placeholder?: string;
  countries: CountryOption[];
  selectedId: string;
  disabledId?: string;
  onSelect: (id: string) => void;
  accentColor?: "gold" | "emerald";
}

const SearchableCountrySelect: React.FC<SearchableCountrySelectProps> = ({
  label,
  placeholder = "Choose a country...",
  countries,
  selectedId,
  disabledId,
  onSelect,
  accentColor = "gold",
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [focusedIdx, setFocusedIdx] = useState(-1);
  const containerRef = useRef<HTMLDivElement>(null);

  const selectedCountry = useMemo(() => {
    return countries.find((c) => (c._id || c.id || c.name) === selectedId);
  }, [countries, selectedId]);

  const filteredCountries = useMemo(() => {
    if (!searchQuery.trim()) return countries;
    const q = searchQuery.toLowerCase().trim();
    return countries.filter(
      (c) =>
        c.name.toLowerCase().includes(q) ||
        (c.capital && c.capital.toLowerCase().includes(q)) ||
        (c.code && c.code.toLowerCase().includes(q)) ||
        (c.region && c.region.toLowerCase().includes(q))
    );
  }, [countries, searchQuery]);

  // Click outside listener to close dropdown
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (!isOpen) {
      if (e.key === "ArrowDown" || e.key === "Enter" || e.key === " ") {
        setIsOpen(true);
        e.preventDefault();
      }
      return;
    }

    if (e.key === "ArrowDown") {
      e.preventDefault();
      setFocusedIdx((prev) => (prev + 1) % filteredCountries.length);
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setFocusedIdx((prev) => (prev - 1 + filteredCountries.length) % filteredCountries.length);
    } else if (e.key === "Enter") {
      e.preventDefault();
      if (focusedIdx >= 0 && focusedIdx < filteredCountries.length) {
        const item = filteredCountries[focusedIdx];
        const itemKey = item._id || item.id || item.name;
        if (itemKey !== disabledId) {
          onSelect(itemKey);
          setIsOpen(false);
        }
      }
    } else if (e.key === "Escape") {
      setIsOpen(false);
    }
  };

  const activeBorder = accentColor === "emerald" ? "border-accentEmerald" : "border-accentGold";
  const activeBg = accentColor === "emerald" ? "bg-accentEmerald/20 text-accentEmerald" : "bg-accentGold/20 text-accentGold";

  return (
    <div ref={containerRef} className="space-y-1.5 relative">
      <label className="text-xs font-bold text-gray-300 uppercase tracking-wider block">
        {label}
      </label>

      {/* Select Control Button */}
      <div
        tabIndex={0}
        onClick={() => setIsOpen(!isOpen)}
        onKeyDown={handleKeyDown}
        className={`w-full px-4 py-3 bg-darkBg/90 border rounded-xl text-sm font-semibold flex items-center justify-between cursor-pointer transition-all shadow-md ${
          isOpen ? `${activeBorder} ring-1 ring-accentGold/30` : "border-white/10 hover:border-white/20"
        }`}
      >
        {selectedCountry ? (
          <div className="flex items-center space-x-3 text-white truncate">
            {selectedCountry.heroImages?.[0] || selectedCountry.image ? (
              <img
                src={selectedCountry.heroImages?.[0] || selectedCountry.image}
                alt=""
                className="w-6 h-6 rounded-md object-cover border border-white/20 shrink-0"
              />
            ) : (
              <Globe className="h-4 w-4 text-accentGold shrink-0" />
            )}
            <span className="font-extrabold text-white text-base truncate">{selectedCountry.name}</span>
            {selectedCountry.code && (
              <span className="text-[10px] font-bold text-accentGold bg-accentGold/10 px-2 py-0.5 rounded border border-accentGold/20 shrink-0">
                {selectedCountry.code}
              </span>
            )}
          </div>
        ) : (
          <span className="text-gray-400 font-normal">{placeholder}</span>
        )}

        <div className="flex items-center space-x-1.5 text-gray-400 ml-2">
          {selectedId && (
            <button
              onClick={(e) => {
                e.stopPropagation();
                onSelect("");
              }}
              className="p-1 hover:text-white transition-colors"
              title="Clear selection"
            >
              <X className="h-3.5 w-3.5 text-gray-400 hover:text-red-400" />
            </button>
          )}
          <ChevronDown className={`h-4 w-4 transition-transform duration-200 ${isOpen ? "rotate-180 text-accentGold" : ""}`} />
        </div>
      </div>

      {/* Searchable Options Dropdown Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 5, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 5, scale: 0.98 }}
            transition={{ duration: 0.15 }}
            className="absolute left-0 right-0 top-full mt-2 bg-slate-900 border-2 border-accentGold/40 rounded-2xl shadow-2xl overflow-hidden z-50 divide-y divide-white/10"
          >
            {/* Search Input Box inside Dropdown */}
            <div className="p-3 bg-black/40 relative">
              <Search className="h-4 w-4 text-accentGold absolute left-6 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => {
                  setSearchQuery(e.target.value);
                  setFocusedIdx(0);
                }}
                onClick={(e) => e.stopPropagation()}
                placeholder="Type to search country..."
                className="w-full pl-9 pr-8 py-2 bg-darkBg border border-white/15 rounded-xl text-xs text-white placeholder-gray-400 focus:outline-none focus:border-accentGold"
                autoFocus
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery("")}
                  className="absolute right-6 top-1/2 -translate-y-1/2 text-gray-400 hover:text-white"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              )}
            </div>

            {/* Scrollable Country List */}
            <div className="max-h-60 overflow-y-auto divide-y divide-white/5 scrollbar-thin scrollbar-thumb-white/10">
              {filteredCountries.length === 0 ? (
                <div className="p-4 text-center text-xs text-gray-400">
                  No matching countries found
                </div>
              ) : (
                filteredCountries.map((c, idx) => {
                  const key = c._id || c.id || c.name;
                  const isSelected = key === selectedId;
                  const isDisabled = key === disabledId;
                  const isFocused = idx === focusedIdx;

                  return (
                    <div
                      key={key}
                      onClick={() => {
                        if (!isDisabled) {
                          onSelect(key);
                          setIsOpen(false);
                        }
                      }}
                      onMouseEnter={() => setFocusedIdx(idx)}
                      className={`px-4 py-3 flex items-center justify-between transition-colors cursor-pointer ${
                        isDisabled
                          ? "opacity-40 cursor-not-allowed bg-white/5"
                          : isSelected
                          ? activeBg
                          : isFocused
                          ? "bg-white/10 text-white"
                          : "hover:bg-white/5 text-white"
                      }`}
                    >
                      <div className="flex items-center space-x-3 truncate">
                        {c.heroImages?.[0] || c.image ? (
                          <img
                            src={c.heroImages?.[0] || c.image}
                            alt=""
                            className="w-7 h-7 rounded-md object-cover border border-white/15 shrink-0"
                          />
                        ) : (
                          <Globe className="h-4 w-4 text-accentGold shrink-0" />
                        )}
                        <div className="truncate">
                          <div className="font-bold text-sm text-white truncate">{c.name}</div>
                          {c.capital && (
                            <div className="text-[11px] text-amber-300/80 font-medium truncate">
                              Capital: {c.capital}
                            </div>
                          )}
                        </div>
                      </div>

                      <div className="flex items-center space-x-2 shrink-0">
                        {c.region && (
                          <span className="text-[10px] font-bold text-accentGold bg-accentGold/10 px-2 py-0.5 rounded border border-accentGold/20">
                            {c.region}
                          </span>
                        )}
                        {isDisabled && (
                          <span className="text-[10px] font-bold text-gray-400 italic">Already Selected</span>
                        )}
                        {isSelected && <Check className="h-4 w-4 text-accentGold shrink-0" />}
                      </div>
                    </div>
                  );
                })
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

const ComparePage: React.FC = () => {
  const [countriesList, setCountriesList] = useState<CountryOption[]>([]);
  const [countryAId, setCountryAId] = useState<string>("");
  const [countryBId, setCountryBId] = useState<string>("");

  const [comparison, setComparison] = useState<{
    countryA: ComparedCountry;
    countryB: ComparedCountry;
  } | null>(null);

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Fetch complete country dataset from backend API
  useEffect(() => {
    const fetchOptions = async () => {
      try {
        const res = await axios.get("/countries");
        
        console.log("[ComparePage Debug] /countries raw response shape:", {
          success: res.data?.success,
          count: res.data?.count,
          hasCountriesArray: Array.isArray(res.data?.countries),
          resDataType: typeof res.data,
        });

        let rawCountries: CountryOption[] = [];

        if (res.data && res.data.success && Array.isArray(res.data.countries)) {
          rawCountries = res.data.countries;
        } else if (Array.isArray(res.data)) {
          rawCountries = res.data;
        } else if (res.data && res.data.countries) {
          rawCountries = res.data.countries;
        } else {
          rawCountries = ALL_COUNTRIES as any;
        }

        console.log(`[ComparePage Debug] Number of countries fetched: ${rawCountries.length}`);

        // Sort countries alphabetically by name
        const sorted = [...rawCountries].sort((a, b) =>
          a.name.localeCompare(b.name)
        );

        console.log(`[ComparePage Debug] Dropdown option count (sorted): ${sorted.length}`);
        setCountriesList(sorted);
      } catch (err) {
        console.error("[ComparePage Debug] Error fetching country list:", err);
        // Fallback to client ALL_COUNTRIES dataset so page is never empty
        const sorted = [...(ALL_COUNTRIES as any)].sort((a, b) =>
          a.name.localeCompare(b.name)
        );
        setCountriesList(sorted);
      }
    };
    fetchOptions();
  }, []);

  const isCompareDisabled = !countryAId || !countryBId || countryAId === countryBId || loading;

  const handleCompare = async () => {
    if (isCompareDisabled) return;

    setError(null);
    setLoading(true);
    setComparison(null);

    try {
      const res = await axios.get("/compare", {
        params: { countryAId, countryBId },
      });
      if (res.data.success) {
        setComparison({
          countryA: res.data.countryA,
          countryB: res.data.countryB,
        });
      }
      setLoading(false);
    } catch (err: any) {
      setError(err.response?.data?.message || "Error executing comparison");
      setLoading(false);
    }
  };

  const parameters = [
    {
      title: "🌐 Primary Values",
      keyA: "values",
      keyB: "values",
      type: "list",
    },
    {
      title: "👋 Greetings Etiquette",
      keyA: "greetings",
      keyB: "greetings",
      type: "text",
    },
    {
      title: "💬 Communication style",
      keyA: "communication",
      keyB: "communication",
      type: "text",
    },
    {
      title: "🍽️ Dining manners",
      keyA: "dining",
      keyB: "dining",
      type: "text",
    },
    {
      title: "🍕 Food habits",
      keyA: "eatingHabits",
      keyB: "eatingHabits",
      type: "text",
    },
    {
      title: "💼 Workplace norms",
      keyA: "workplace",
      keyB: "workplace",
      type: "text",
    },
    {
      title: "🚶 Public expectations",
      keyA: "public",
      keyB: "public",
      type: "text",
    },
    { title: "✅ Key DOs", keyA: "dos", keyB: "dos", type: "bullets" },
    { title: "❌ Key DONTs", keyA: "donts", keyB: "donts", type: "bullets" },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 flex-grow relative">
      <div className="absolute top-10 left-10 w-96 h-96 bg-accentGold/5 rounded-full filter blur-[120px] pointer-events-none"></div>

      {/* Header */}
      <div className="mb-10 space-y-4">
        <div className="flex items-center space-x-2 text-accentGold text-sm font-semibold tracking-wider uppercase">
          <Columns className="h-4 w-4" />
          <span>Comparative Intelligence</span>
        </div>
        <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight font-sans text-white">
          Cross-Cultural <span className="text-accentGold">Comparison</span>
        </h1>
        <p className="text-sm text-gray-300 max-w-xl font-light">
          Select any two countries to overlay their greeting styles, dining
          rules, conversational norms, and corporate expectations.
        </p>
      </div>

      {/* Selectors Bar */}
      <div className="glass-panel p-6 rounded-3xl border border-white/10 shadow-xl mb-10 flex flex-col md:flex-row items-center justify-between gap-6 relative z-10">
        <div className="w-full grid grid-cols-1 md:grid-cols-2 gap-6 flex-grow">
          {/* Country A Selection */}
          <SearchableCountrySelect
            label="First Country"
            placeholder="Select First Country..."
            countries={countriesList}
            selectedId={countryAId}
            disabledId={countryBId}
            onSelect={(idKey) => {
              setCountryAId(idKey);
              setError(null);
            }}
            accentColor="gold"
          />

          {/* Country B Selection */}
          <SearchableCountrySelect
            label="Second Country"
            placeholder="Select Second Country..."
            countries={countriesList}
            selectedId={countryBId}
            disabledId={countryAId}
            onSelect={(idKey) => {
              setCountryBId(idKey);
              setError(null);
            }}
            accentColor="emerald"
          />
        </div>

        {/* Compare Trigger Button */}
        <div className="w-full md:w-auto pt-4 md:pt-6">
          <button
            onClick={handleCompare}
            disabled={isCompareDisabled}
            className={`w-full md:w-auto px-8 py-3.5 text-darkBg rounded-xl font-bold text-sm flex items-center justify-center space-x-2 shrink-0 transition-all ${
              isCompareDisabled
                ? "bg-gray-700 text-gray-400 opacity-50 cursor-not-allowed shadow-none"
                : "bg-gradient-to-r from-accentGold to-accentGold-dark shadow-glow-gold hover:scale-[1.02] active:scale-[0.98] cursor-pointer"
            }`}
          >
            <ArrowLeftRight className="h-4 w-4 text-darkBg" />
            <span>Compare Cultures</span>
          </button>
        </div>
      </div>

      {error && (
        <div className="max-w-md mx-auto mb-10 p-3 rounded-lg bg-red-500/10 border border-red-500/30 text-red-400 text-xs text-center font-semibold">
          {error}
        </div>
      )}

      {/* Comparison Grid */}
      <AnimatePresence>
        {loading && (
          <div className="text-center py-20">
            <div className="animate-spin rounded-full h-10 w-10 border-t-2 border-b-2 border-accentGold mx-auto"></div>
            <p className="text-xs text-gray-400 mt-4">
              Analyzing differences...
            </p>
          </div>
        )}

        {comparison && !loading && (
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
            className="space-y-6"
          >
            {/* Header Columns */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sticky top-[64px] z-30 bg-darkBg/80 backdrop-blur-md py-4 border-b border-white/5">
              <div className="glass-panel p-4 rounded-2xl border-l-4 border-accentGold flex items-center justify-between">
                <span className="text-xl font-extrabold text-white">
                  {comparison.countryA.name}
                </span>
                <span className="text-xs font-bold text-accentGold px-2.5 py-1 bg-accentGold/10 rounded-lg border border-accentGold/20">
                  {comparison.countryA.code}
                </span>
              </div>
              <div className="glass-panel p-4 rounded-2xl border-l-4 border-accentEmerald flex items-center justify-between">
                <span className="text-xl font-extrabold text-white">
                  {comparison.countryB.name}
                </span>
                <span className="text-xs font-bold text-accentEmerald px-2.5 py-1 bg-accentEmerald/10 rounded-lg border border-accentEmerald/20">
                  {comparison.countryB.code}
                </span>
              </div>
            </div>

            {/* Comparison Cards Grid */}
            <div className="space-y-8">
              {parameters.map((param, index) => (
                <div key={index} className="space-y-3">
                  <h3 className="text-sm font-bold text-accentGold uppercase tracking-wider pl-1">
                    {param.title}
                  </h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {/* Country A Block */}
                    <div className="glass-panel p-5 rounded-2xl border border-white/10 relative overflow-hidden">
                      {param.type === "text" && (
                        <p className="text-xs text-gray-300 leading-relaxed font-light">
                          {
                            comparison.countryA[
                              param.keyA as keyof ComparedCountry
                            ] || "N/A"
                          }
                        </p>
                      )}

                      {param.type === "list" && (
                        <div className="flex flex-wrap gap-1.5">
                          {(
                            (comparison.countryA[
                              param.keyA as keyof ComparedCountry
                            ] as string[]) || []
                          ).map((val, idx) => (
                            <span
                              key={idx}
                              className="bg-accentGold/10 text-accentGold border border-accentGold/20 px-3 py-1 rounded-full text-[10px] font-semibold"
                            >
                              {val}
                            </span>
                          ))}
                        </div>
                      )}

                      {param.type === "bullets" && (
                        <ul className="space-y-2.5">
                          {(
                            (comparison.countryA[
                              param.keyA as keyof ComparedCountry
                            ] as string[]) || []
                          ).map((item, idx) => (
                            <li
                              key={idx}
                              className="flex items-start space-x-2 text-xs text-gray-300 font-light leading-relaxed"
                            >
                              {param.keyA === "dos" ? (
                                <Check className="h-3.5 w-3.5 text-accentEmerald shrink-0 mt-0.5" />
                              ) : (
                                <X className="h-3.5 w-3.5 text-red-400 shrink-0 mt-0.5" />
                              )}
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      )}
                    </div>

                    {/* Country B Block */}
                    <div className="glass-panel p-5 rounded-2xl border border-white/10 relative overflow-hidden">
                      {param.type === "text" && (
                        <p className="text-xs text-gray-300 leading-relaxed font-light">
                          {
                            comparison.countryB[
                              param.keyB as keyof ComparedCountry
                            ] || "N/A"
                          }
                        </p>
                      )}

                      {param.type === "list" && (
                        <div className="flex flex-wrap gap-1.5">
                          {(
                            (comparison.countryB[
                              param.keyB as keyof ComparedCountry
                            ] as string[]) || []
                          ).map((val, idx) => (
                            <span
                              key={idx}
                              className="bg-accentEmerald/10 text-accentEmerald border border-accentEmerald/20 px-3 py-1 rounded-full text-[10px] font-semibold"
                            >
                              {val}
                            </span>
                          ))}
                        </div>
                      )}

                      {param.type === "bullets" && (
                        <ul className="space-y-2.5">
                          {(
                            (comparison.countryB[
                              param.keyB as keyof ComparedCountry
                            ] as string[]) || []
                          ).map((item, idx) => (
                            <li
                              key={idx}
                              className="flex items-start space-x-2 text-xs text-gray-300 font-light leading-relaxed"
                            >
                              {param.keyB === "dos" ? (
                                <Check className="h-3.5 w-3.5 text-accentEmerald shrink-0 mt-0.5" />
                              ) : (
                                <X className="h-3.5 w-3.5 text-red-400 shrink-0 mt-0.5" />
                              )}
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default ComparePage;
