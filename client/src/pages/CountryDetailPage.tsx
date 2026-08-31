import React, { useState, useEffect } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import axios from "../api/axios";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowLeft,
  Heart,
  BookOpen,
  Utensils,
  Calendar,
  CheckCircle2,
  XCircle,
  Info,
  Sparkles,
  MapPin,
  Compass,
  GraduationCap,
  Briefcase,
  Shield,
  SunMedium,
  ChevronLeft,
  ChevronRight,
  Landmark,
} from "lucide-react";
import { useAuth } from "../context/AuthContext";
import { ALL_COUNTRIES, formatPopulation } from "../data/countriesData";
import type { CountryData } from "../data/countriesData";

const DEFAULT_FALLBACK_IMAGE = "https://images.unsplash.com/photo-1488646953014-85cb44e25828?q=80&w=800";

const CountryDetailPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { user, toggleSaveCountry } = useAuth();
  const [country, setCountry] = useState<CountryData | null>(null);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState<string>("overview");
  const [currentImageIndex, setCurrentImageIndex] = useState<number>(0);

  // Guest favorites state stored in localStorage
  const [guestFavorites, setGuestFavorites] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem("rexplore_guest_favorites");
      return saved ? JSON.parse(saved) : [];
    } catch (e) {
      return [];
    }
  });

  const fetchCountryDetail = async () => {
    try {
      setLoading(true);

      // Fetch directly from backend API (MongoDB single source of truth)
      if (id) {
        try {
          const res = await axios.get(`/countries/${id}`);
          if (res.data && res.data.success && res.data.country) {
            setCountry(res.data.country);
            setLoading(false);
            return;
          }
        } catch (apiErr) {
          console.warn("Direct ID fetch failed, attempting list match:", apiErr);
        }

        // Match from backend country list
        const allRes = await axios.get("/countries");
        if (allRes.data && allRes.data.success && Array.isArray(allRes.data.countries)) {
          const match = allRes.data.countries.find(
            (c: CountryData) =>
              c._id === id ||
              c.id?.toLowerCase() === id?.toLowerCase() ||
              c.name?.toLowerCase() === id?.toLowerCase() ||
              c.code?.toLowerCase() === id?.toLowerCase()
          );
          if (match) {
            setCountry(match);
            setLoading(false);
            return;
          }
        }
      }

      // Final fallback match to local ALL_COUNTRIES dataset
      const localMatch = ALL_COUNTRIES.find(
        (c) =>
          c._id === id ||
          c.id?.toLowerCase() === id?.toLowerCase() ||
          c.name?.toLowerCase() === id?.toLowerCase() ||
          c.code?.toLowerCase() === id?.toLowerCase()
      ) || ALL_COUNTRIES[0];

      setCountry(localMatch);
    } catch (error) {
      console.error("Error retrieving country details:", error);
      const fallback = ALL_COUNTRIES.find(
        (c) => c.name?.toLowerCase() === id?.toLowerCase() || c.id?.toLowerCase() === id?.toLowerCase()
      ) || ALL_COUNTRIES[0];
      setCountry(fallback);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCountryDetail();
    setCurrentImageIndex(0);
    setActiveTab("overview");
  }, [id]);

  // Dual-mode Favorites (Supports authenticated users AND guest localStorage)
  const isFavorited = () => {
    if (!country) return false;
    const countryId = country._id || country.id || country.name;
    if (user && user.savedCountries) {
      return user.savedCountries.some(
        (c: any) =>
          c._id === countryId ||
          c.id === countryId ||
          c === countryId ||
          c.name?.toLowerCase() === country.name.toLowerCase()
      );
    }
    return guestFavorites.some(
      (fav) => fav === countryId || fav.toLowerCase() === country.name.toLowerCase()
    );
  };

  const handleFavoriteClick = async () => {
    if (!country) return;
    const countryId = country._id || country.id || country.name;
    if (user) {
      await toggleSaveCountry(countryId);
    } else {
      let updated: string[];
      if (guestFavorites.includes(countryId)) {
        updated = guestFavorites.filter((idKey) => idKey !== countryId);
      } else {
        updated = [...guestFavorites, countryId];
      }
      setGuestFavorites(updated);
      try {
        localStorage.setItem("rexplore_guest_favorites", JSON.stringify(updated));
      } catch (err) {
        console.error("Error saving guest favorites:", err);
      }
    }
  };

  // Opens AI assistant page with prefilled country query
  const handleAskAI = () => {
    if (!country) return;
    navigate("/ai-assistant", { state: { prefilledQuery: `Tell me about ${country.name}` } });
  };

  if (loading) {
    return (
      <div className="min-h-[80vh] flex items-center justify-center bg-darkBg">
        <div className="flex flex-col items-center space-y-4">
          <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-accentGold"></div>
          <p className="text-sm text-gray-400 font-light">Retrieving country intelligence from MongoDB...</p>
        </div>
      </div>
    );
  }

  if (!country) {
    return (
      <div className="max-w-md mx-auto text-center py-20 px-4 space-y-4">
        <h2 className="text-xl font-bold text-white">Destination not found</h2>
        <Link
          to="/explore"
          className="inline-flex items-center space-x-1.5 text-accentGold hover:underline text-sm font-semibold"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Back to Explore Hub</span>
        </Link>
      </div>
    );
  }

  // Representative hero images gallery
  const galleryImages = country.heroImages && country.heroImages.length > 0 ? country.heroImages : [country.image || DEFAULT_FALLBACK_IMAGE];

  const nextImage = () => {
    setCurrentImageIndex((prev) => (prev + 1) % galleryImages.length);
  };

  const prevImage = () => {
    setCurrentImageIndex((prev) => (prev - 1 + galleryImages.length) % galleryImages.length);
  };

  // Strictly ONLY these 9 required sections
  const tabs = [
    { id: "overview", label: "Overview", icon: Info },
    { id: "attractions", label: "Top Attractions", icon: Landmark },
    { id: "history", label: "History", icon: BookOpen },
    { id: "food", label: "Food", icon: Utensils },
    { id: "festivals", label: "Festivals", icon: Calendar },
    { id: "tourism", label: "Tourism", icon: Compass },
    { id: "study-abroad", label: "Study Abroad", icon: GraduationCap },
    { id: "work-culture", label: "Work Culture", icon: Briefcase },
    { id: "laws-customs", label: "Laws & Customs", icon: Shield },
  ];

  // Data presence checkers
  const hasAttractions = country.travelGuide?.topAttractions && country.travelGuide.topAttractions.length > 0;
  const hasHistory = Boolean(country.culture?.history || (country.culture?.values && country.culture.values.length > 0));
  const hasFood = Boolean(country.food?.eatingHabits || country.food?.foodEtiquette || (country.food?.traditionalDishes && country.food.traditionalDishes.length > 0));
  const hasFestivals = country.festivals && country.festivals.length > 0;
  const hasTourism = Boolean((country.travelGuide?.hiddenGems && country.travelGuide.hiddenGems.length > 0) || (country.travelGuide?.safetyTips && country.travelGuide.safetyTips.length > 0) || country.quickFacts?.visaOverview || country.quickFacts?.climate);
  const hasStudyAbroad = Boolean((country.studyAbroad?.topUniversities && country.studyAbroad.topUniversities.length > 0) || country.studyAbroad?.studentLife);
  const hasWorkCulture = Boolean(country.workingAbroad?.workCulture || country.etiquette?.workplaceBehavior || (country.workingAbroad?.keyIndustries && country.workingAbroad.keyIndustries.length > 0));
  const hasLawsCustoms = Boolean(country.etiquette?.greetings || country.etiquette?.communicationStyle || country.etiquette?.publicBehavior || (country.cultureRules?.dos && country.cultureRules.dos.length > 0) || (country.cultureRules?.donts && country.cultureRules.donts.length > 0));

  const renderEmptyFallback = () => (
    <div className="p-10 text-center glass-panel rounded-3xl border border-white/5 space-y-2 my-4">
      <p className="text-base font-semibold text-gray-400">Information coming soon.</p>
    </div>
  );

  return (
    <div className="flex-grow min-h-screen pb-16 relative">
      {/* Background radial glows */}
      <div className="absolute top-10 right-10 w-96 h-96 bg-accentGold/5 rounded-full filter blur-[120px] pointer-events-none"></div>

      {/* Hero Banner & Gallery Slider */}
      <div className="relative h-72 sm:h-96 md:h-[420px] overflow-hidden bg-darkBg">
        <AnimatePresence mode="wait">
          <motion.img
            key={currentImageIndex}
            src={galleryImages[currentImageIndex]}
            alt={country.name}
            initial={{ opacity: 0.4, scale: 1.05 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0.4 }}
            transition={{ duration: 0.5 }}
            onError={(e) => {
              (e.target as HTMLImageElement).src = DEFAULT_FALLBACK_IMAGE;
            }}
            className="w-full h-full object-cover"
          />
        </AnimatePresence>
        <div className="absolute inset-0 bg-gradient-to-t from-darkBg via-darkBg/50 to-transparent"></div>

        {/* Navigation & Controls */}
        <div className="absolute top-6 left-6 right-6 flex justify-between items-center z-20">
          <Link
            to="/explore"
            className="flex items-center space-x-1.5 px-3.5 py-2 bg-darkBg/80 backdrop-blur-md rounded-xl text-xs font-semibold border border-white/10 hover:bg-white/10 transition-all text-white shadow-lg"
          >
            <ArrowLeft className="h-4 w-4 text-accentGold" />
            <span>Explore Destinations</span>
          </Link>

          {galleryImages.length > 1 && (
            <div className="flex items-center space-x-2 bg-darkBg/80 backdrop-blur-md px-2.5 py-1 rounded-xl border border-white/10">
              <button onClick={prevImage} className="p-1 text-gray-300 hover:text-white transition-colors cursor-pointer">
                <ChevronLeft className="h-4 w-4" />
              </button>
              <span className="text-[11px] font-bold text-accentGold">
                {currentImageIndex + 1} / {galleryImages.length}
              </span>
              <button onClick={nextImage} className="p-1 text-gray-300 hover:text-white transition-colors cursor-pointer">
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          )}
        </div>

        {/* Hero Title & Actions */}
        <div className="absolute bottom-6 left-6 right-6 flex flex-col md:flex-row md:items-end justify-between gap-4 z-20">
          <div className="space-y-2">
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-xs uppercase font-extrabold text-accentGold tracking-widest px-2.5 py-0.5 bg-accentGold/15 border border-accentGold/30 rounded-md">
                {country.region}
              </span>
              <span className="text-xs font-bold text-gray-300 bg-white/10 backdrop-blur-md px-2.5 py-0.5 rounded-md border border-white/10 flex items-center space-x-1">
                <MapPin className="h-3 w-3 text-accentGold" />
                <span>Capital: {country.capital || 'N/A'}</span>
              </span>
            </div>

            <div className="flex items-center space-x-3">
              <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight font-sans text-white">
                {country.name}
              </h1>
              <span className="text-sm font-bold text-accentGold bg-darkBg/80 px-3 py-1 rounded-xl border border-accentGold/20">
                {country.code}
              </span>
            </div>

            <p className="text-xs sm:text-sm text-gray-300 italic font-light max-w-2xl leading-relaxed">
              "{country.description}"
            </p>
          </div>

          {/* Header Action: Favorite Toggle (Supports both Authenticated and Guest users) */}
          <div className="flex items-center space-x-3 shrink-0">
            <button
              onClick={handleFavoriteClick}
              title={isFavorited() ? "Remove from favorites" : "Add to favorites"}
              className={`p-3 rounded-2xl border transition-all cursor-pointer ${
                isFavorited()
                  ? "bg-red-500/20 border-red-500/40 text-red-400 shadow-glow-red"
                  : "bg-darkBg/80 backdrop-blur-md border-white/10 text-gray-300 hover:text-white"
              }`}
            >
              <Heart className={`h-5 w-5 ${isFavorited() ? "fill-current text-red-500" : ""}`} />
            </button>
          </div>
        </div>
      </div>

      {/* Main Details Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-8">
        {/* Gallery Thumbnails */}
        {galleryImages.length > 1 && (
          <div className="mb-6 flex space-x-3 overflow-x-auto pb-2 scrollbar-none">
            {galleryImages.map((imgUrl, idx) => (
              <button
                key={idx}
                onClick={() => setCurrentImageIndex(idx)}
                className={`h-14 w-20 rounded-xl overflow-hidden border-2 transition-all shrink-0 cursor-pointer ${
                  currentImageIndex === idx ? "border-accentGold scale-105 shadow-glow-gold" : "border-white/10 opacity-60 hover:opacity-100"
                }`}
              >
                <img src={imgUrl} alt="" className="w-full h-full object-cover" />
              </button>
            ))}
          </div>
        )}

        {/* 9 Exact Navigation Section Tabs */}
        <div className="flex items-center gap-2 border-b border-white/10 pb-4 overflow-x-auto scrollbar-none">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center space-x-2 px-3.5 py-2.5 rounded-2xl text-xs sm:text-sm font-semibold border transition-all shrink-0 cursor-pointer ${
                  active
                    ? "border-accentGold bg-accentGold/15 text-accentGold shadow-glow-gold font-bold"
                    : "border-transparent text-gray-400 hover:text-white hover:bg-white/5"
                }`}
              >
                <Icon className="h-4 w-4" />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>

        {/* Tab Content Display - Strictly handling the 9 sections */}
        <div className="mt-8">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.2 }}
              className="glass-panel p-6 sm:p-8 rounded-3xl border border-white/10 shadow-2xl relative min-h-[300px]"
            >
              {/* 1. OVERVIEW */}
              {activeTab === "overview" && (
                <div className="space-y-8">
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                    <div className="p-4 bg-white/5 border border-white/5 rounded-2xl space-y-1">
                      <span className="text-[10px] uppercase font-bold text-accentGold tracking-wider block">Capital</span>
                      <span className="text-sm font-bold text-white">{country.quickFacts?.capital || country.capital || "N/A"}</span>
                    </div>
                    <div className="p-4 bg-white/5 border border-white/5 rounded-2xl space-y-1">
                      <span className="text-[10px] uppercase font-bold text-accentGold tracking-wider block">Population</span>
                      <span className="text-sm font-bold text-white">{formatPopulation(country.quickFacts?.population)}</span>
                    </div>
                    <div className="p-4 bg-white/5 border border-white/5 rounded-2xl space-y-1">
                      <span className="text-[10px] uppercase font-bold text-accentGold tracking-wider block">Official Language</span>
                      <span className="text-sm font-bold text-white">{country.quickFacts?.language || "N/A"}</span>
                    </div>
                    <div className="p-4 bg-white/5 border border-white/5 rounded-2xl space-y-1">
                      <span className="text-[10px] uppercase font-bold text-accentGold tracking-wider block">Currency</span>
                      <span className="text-sm font-bold text-white">{country.quickFacts?.currency || "N/A"}</span>
                    </div>
                  </div>

                  <div className="space-y-3 pt-2">
                    <h3 className="text-lg font-bold border-l-2 border-accentGold pl-3 text-white">Country Summary</h3>
                    <p className="text-sm text-gray-300 leading-relaxed font-light">{country.description || "N/A"}</p>
                  </div>

                  {country.interestingFacts && country.interestingFacts.length > 0 && (
                    <div className="space-y-4 pt-4 border-t border-white/5">
                      <h3 className="text-lg font-bold border-l-2 border-accentGold pl-3 flex items-center space-x-2 text-white">
                        <Sparkles className="h-4 w-4 text-accentGold" />
                        <span>Key Facts & Insights</span>
                      </h3>
                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                        {country.interestingFacts.map((fact, idx) => (
                          <div key={idx} className="p-4 bg-accentGold/5 border border-accentGold/10 rounded-2xl text-xs text-gray-300 leading-relaxed font-light">
                            <span className="text-accentGold font-bold block mb-1">Highlight #{idx + 1}</span>
                            {fact}
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              )}

              {/* 2. TOP ATTRACTIONS */}
              {activeTab === "attractions" && (
                !hasAttractions ? renderEmptyFallback() : (
                  <div className="space-y-6">
                    <h3 className="text-lg font-bold border-l-2 border-accentGold pl-3 text-white">
                      Famous Landmarks & Destinations
                    </h3>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                      {country.travelGuide.topAttractions.map((item, idx) => (
                        <div key={idx} className="flex items-center space-x-3 bg-white/5 border border-white/10 p-4 rounded-2xl hover:border-accentGold/30 transition-colors">
                          <div className="p-2.5 bg-accentGold/15 rounded-xl text-accentGold border border-accentGold/20 shrink-0">
                            <Landmark className="h-5 w-5" />
                          </div>
                          <div>
                            <h4 className="text-sm font-bold text-white">{item}</h4>
                            <span className="text-[10px] text-gray-400 uppercase tracking-wider font-semibold">Must-Visit Attraction</span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )
              )}

              {/* 3. HISTORY */}
              {activeTab === "history" && (
                !hasHistory ? renderEmptyFallback() : (
                  <div className="space-y-8">
                    {country.culture?.history && (
                      <div className="space-y-3">
                        <h3 className="text-lg font-bold border-l-2 border-accentGold pl-3 text-white">
                          Historical Heritage
                        </h3>
                        <p className="text-sm text-gray-300 leading-relaxed font-light">
                          {country.culture.history}
                        </p>
                      </div>
                    )}

                    {country.culture?.values && country.culture.values.length > 0 && (
                      <div className="space-y-3 pt-2">
                        <h3 className="text-lg font-bold border-l-2 border-accentGold pl-3 text-white">
                          Core Cultural Values
                        </h3>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                          {country.culture.values.map((val, idx) => (
                            <div key={idx} className="flex items-center space-x-3 bg-white/5 border border-white/5 p-3.5 rounded-2xl">
                              <span className="h-2 w-2 rounded-full bg-accentGold shrink-0"></span>
                              <span className="text-xs text-gray-200 font-semibold">{val}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                )
              )}

              {/* 4. FOOD */}
              {activeTab === "food" && (
                !hasFood ? renderEmptyFallback() : (
                  <div className="space-y-8">
                    {country.food?.eatingHabits && (
                      <div className="p-4 bg-white/5 border border-white/5 rounded-2xl space-y-2">
                        <h4 className="text-xs font-bold text-accentGold uppercase tracking-wider">Culinary Habits & Culture</h4>
                        <p className="text-xs text-gray-300 font-light leading-relaxed">{country.food.eatingHabits}</p>
                      </div>
                    )}

                    {country.food?.traditionalDishes && country.food.traditionalDishes.length > 0 && (
                      <div className="space-y-4">
                        <h3 className="text-lg font-bold border-l-2 border-accentGold pl-3 text-white">
                          Traditional Dishes
                        </h3>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                          {country.food.traditionalDishes.map((dish, idx) => (
                            <div key={idx} className="flex items-center space-x-4 bg-white/5 border border-white/10 p-4 rounded-2xl hover:border-accentGold/30 transition-all">
                              <img src={dish.image || DEFAULT_FALLBACK_IMAGE} alt={dish.name} className="w-20 h-20 object-cover rounded-xl shrink-0 border border-white/10" onError={(e) => { (e.target as HTMLImageElement).src = DEFAULT_FALLBACK_IMAGE; }} />
                              <div className="space-y-1">
                                <h4 className="text-sm font-bold text-white">{dish.name}</h4>
                                <p className="text-[11px] text-gray-300 leading-normal font-light">{dish.description}</p>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                )
              )}

              {/* 5. FESTIVALS */}
              {activeTab === "festivals" && (
                !hasFestivals ? renderEmptyFallback() : (
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                    {country.festivals.map((fest, idx) => (
                      <div key={idx} className="glass-panel p-5 rounded-2xl border border-white/10 space-y-3">
                        <h4 className="text-lg font-bold text-white">{fest.name}</h4>
                        {fest.origin && (
                          <p className="text-[10px] uppercase font-bold text-accentGold tracking-wider bg-accentGold/10 px-2 py-0.5 rounded border border-accentGold/20 w-fit">
                            Origin: {fest.origin}
                          </p>
                        )}
                        <div className="space-y-2 text-xs pt-1">
                          {fest.meaning && (
                            <p className="text-gray-300 font-light leading-relaxed">
                              <strong className="text-white font-semibold">Meaning: </strong> {fest.meaning}
                            </p>
                          )}
                          {fest.celebrationStyle && (
                            <p className="text-gray-300 font-light leading-relaxed">
                              <strong className="text-white font-semibold">Celebration: </strong> {fest.celebrationStyle}
                            </p>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                )
              )}

              {/* 6. TOURISM */}
              {activeTab === "tourism" && (
                !hasTourism ? renderEmptyFallback() : (
                  <div className="space-y-8">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                      <div className="p-4 bg-white/5 border border-white/5 rounded-2xl space-y-2">
                        <div className="flex items-center space-x-2 text-accentGold">
                          <SunMedium className="h-4 w-4" />
                          <h4 className="text-xs font-bold uppercase tracking-wider">Climate & Seasons</h4>
                        </div>
                        <p className="text-xs text-gray-300 font-light leading-relaxed">{country.quickFacts?.climate || "N/A"}</p>
                      </div>

                      <div className="p-4 bg-white/5 border border-white/5 rounded-2xl space-y-2">
                        <div className="flex items-center space-x-2 text-accentEmerald">
                          <Shield className="h-4 w-4" />
                          <h4 className="text-xs font-bold uppercase tracking-wider">Safety Index</h4>
                        </div>
                        <p className="text-xs text-gray-300 font-light leading-relaxed">{country.quickFacts?.safetyRating || "N/A"}</p>
                      </div>

                      <div className="p-4 bg-white/5 border border-white/5 rounded-2xl space-y-2">
                        <div className="flex items-center space-x-2 text-amber-300">
                          <Compass className="h-4 w-4" />
                          <h4 className="text-xs font-bold uppercase tracking-wider">Visa Overview</h4>
                        </div>
                        <p className="text-xs text-gray-300 font-light leading-relaxed">{country.quickFacts?.visaOverview || "N/A"}</p>
                      </div>
                    </div>

                    {country.travelGuide?.hiddenGems && country.travelGuide.hiddenGems.length > 0 && (
                      <div className="space-y-3">
                        <h3 className="text-base font-bold text-accentEmerald uppercase tracking-wider">Hidden Gems & Local Spots</h3>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                          {country.travelGuide.hiddenGems.map((gem, idx) => (
                            <div key={idx} className="flex items-center space-x-2 bg-accentEmerald/5 p-3 rounded-xl border border-accentEmerald/10 text-xs text-gray-200">
                              <Sparkles className="h-4 w-4 text-accentEmerald shrink-0" />
                              <span>{gem}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                )
              )}

              {/* 7. STUDY ABROAD */}
              {activeTab === "study-abroad" && (
                !hasStudyAbroad ? renderEmptyFallback() : (
                  <div className="space-y-8">
                    {country.studyAbroad?.studentLife && (
                      <div className="p-5 bg-white/5 border border-white/5 rounded-2xl space-y-2">
                        <h3 className="text-sm font-bold text-accentGold uppercase tracking-wider">Student Life & Academic Environment</h3>
                        <p className="text-xs text-gray-300 leading-relaxed font-light">{country.studyAbroad.studentLife}</p>
                      </div>
                    )}

                    {country.studyAbroad?.topUniversities && country.studyAbroad.topUniversities.length > 0 && (
                      <div className="space-y-3">
                        <h3 className="text-base font-bold text-white border-l-2 border-accentGold pl-3">Top Ranked Universities</h3>
                        <div className="flex flex-wrap gap-2">
                          {country.studyAbroad.topUniversities.map((uni, idx) => (
                            <span key={idx} className="bg-white/5 text-xs font-semibold text-gray-200 px-3 py-1.5 rounded-xl border border-white/10">
                              🎓 {uni}
                            </span>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                )
              )}

              {/* 8. WORK CULTURE */}
              {activeTab === "work-culture" && (
                !hasWorkCulture ? renderEmptyFallback() : (
                  <div className="space-y-8">
                    {(country.workingAbroad?.workCulture || country.etiquette?.workplaceBehavior) && (
                      <div className="p-5 bg-white/5 border border-white/5 rounded-2xl space-y-2">
                        <h3 className="text-sm font-bold text-accentGold uppercase tracking-wider">Workplace Dynamics & Expectations</h3>
                        <p className="text-xs text-gray-300 leading-relaxed font-light">
                          {country.workingAbroad?.workCulture || country.etiquette?.workplaceBehavior}
                        </p>
                      </div>
                    )}

                    {country.workingAbroad?.keyIndustries && country.workingAbroad.keyIndustries.length > 0 && (
                      <div className="space-y-3">
                        <h3 className="text-base font-bold text-white border-l-2 border-accentGold pl-3">Key In-Demand Industries</h3>
                        <div className="flex flex-wrap gap-2">
                          {country.workingAbroad.keyIndustries.map((ind, idx) => (
                            <span key={idx} className="bg-accentEmerald/10 text-xs font-semibold text-accentEmerald px-3 py-1.5 rounded-xl border border-accentEmerald/20">
                              💼 {ind}
                            </span>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                )
              )}

              {/* 9. LAWS & CUSTOMS */}
              {activeTab === "laws-customs" && (
                !hasLawsCustoms ? renderEmptyFallback() : (
                  <div className="space-y-8">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      {country.etiquette?.greetings && (
                        <div className="bg-white/5 p-4 rounded-2xl border border-white/5 space-y-1">
                          <span className="font-bold text-white uppercase text-[10px] tracking-wider block text-accentGold">Greetings Etiquette</span>
                          <p className="text-xs text-gray-300 font-light leading-relaxed">{country.etiquette.greetings}</p>
                        </div>
                      )}
                      {country.etiquette?.publicBehavior && (
                        <div className="bg-white/5 p-4 rounded-2xl border border-white/5 space-y-1">
                          <span className="font-bold text-white uppercase text-[10px] tracking-wider block text-accentGold">Public Laws & Social Behavior</span>
                          <p className="text-xs text-gray-300 font-light leading-relaxed">{country.etiquette.publicBehavior}</p>
                        </div>
                      )}
                    </div>

                    {/* DOs & DONTs */}
                    {((country.cultureRules?.dos && country.cultureRules.dos.length > 0) || (country.cultureRules?.donts && country.cultureRules.donts.length > 0)) && (
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-4 border-t border-white/5">
                        {country.cultureRules?.dos && country.cultureRules.dos.length > 0 && (
                          <div className="space-y-3">
                            <h4 className="text-sm font-bold text-accentEmerald flex items-center space-x-2">
                              <CheckCircle2 className="h-4 w-4" />
                              <span>Cultural DOs</span>
                            </h4>
                            <ul className="space-y-2">
                              {country.cultureRules.dos.map((item, idx) => (
                                <li key={idx} className="flex items-start space-x-2.5 bg-accentEmerald/5 border border-accentEmerald/10 p-3 rounded-xl text-xs text-gray-300 font-light">
                                  <CheckCircle2 className="h-4 w-4 text-accentEmerald shrink-0 mt-0.5" />
                                  <span>{item}</span>
                                </li>
                              ))}
                            </ul>
                          </div>
                        )}

                        {country.cultureRules?.donts && country.cultureRules.donts.length > 0 && (
                          <div className="space-y-3">
                            <h4 className="text-sm font-bold text-red-400 flex items-center space-x-2">
                              <XCircle className="h-4 w-4" />
                              <span>Cultural DONTs</span>
                            </h4>
                            <ul className="space-y-2">
                              {country.cultureRules.donts.map((item, idx) => (
                                <li key={idx} className="flex items-start space-x-2.5 bg-red-500/5 border border-red-500/10 p-3 rounded-xl text-xs text-gray-300 font-light">
                                  <XCircle className="h-4 w-4 text-red-400 shrink-0 mt-0.5" />
                                  <span>{item}</span>
                                </li>
                              ))}
                            </ul>
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                )
              )}
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Ask AI about this Country - Prominent Bottom CTA Button */}
        <div className="mt-12 p-8 rounded-3xl glass-panel border border-accentGold/30 bg-gradient-to-r from-accentGold/10 via-darkBg to-accentEmerald/10 text-center space-y-4 shadow-glow-gold">
          <div className="inline-flex items-center justify-center p-3 bg-accentGold/20 rounded-2xl text-accentGold border border-accentGold/30 mb-1">
            <Sparkles className="h-6 w-6" />
          </div>
          <h3 className="text-2xl font-extrabold text-white">
            Have questions about visiting, studying, or working in {country.name}?
          </h3>
          <p className="text-sm text-gray-300 max-w-xl mx-auto font-light leading-relaxed">
            Ask our AI Cultural Assistant for instant, tailored guidance on visa rules, dining etiquettes, local social nuances, cost of living, and travel tips.
          </p>
          <div className="pt-2">
            <button
              onClick={handleAskAI}
              className="inline-flex items-center space-x-2.5 px-8 py-4 rounded-2xl bg-gradient-to-r from-accentGold to-amber-300 text-darkBg font-extrabold text-sm sm:text-base shadow-glow-gold hover:scale-105 active:scale-95 transition-all cursor-pointer"
            >
              <Sparkles className="h-5 w-5 text-darkBg animate-pulse" />
              <span>Ask AI about {country.name}</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CountryDetailPage;
