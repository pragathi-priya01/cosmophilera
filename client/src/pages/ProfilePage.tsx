import React, { useState, useEffect } from "react";
import { useAuth } from "../context/AuthContext";
import { User, Heart, LogOut, RefreshCw, Compass } from "lucide-react";
import { Link } from "react-router-dom";

interface SavedCountry {
  _id: string;
  name: string;
  code: string;
  image: string;
  region: string;
}

const ProfilePage: React.FC = () => {
  const {
    user,
    logout,
    toggleSaveCountry,
    refreshProfile,
    updateUserPreferences,
  } = useAuth();

  // Settings update states
  const [purpose, setPurpose] = useState("Travel");
  const [selectedInterests, setSelectedInterests] = useState<string[]>([]);
  const [updating, setUpdating] = useState(false);
  const [notice, setNotice] = useState<string | null>(null);

  const countriesList = ["Japan", "India", "Brazil", "Italy", "Morocco"];
  const purposes = ["Travel", "Study abroad", "Work", "Business"];

  useEffect(() => {
    if (user) {
      setPurpose(user.purpose);
      setSelectedInterests(user.interests || []);
    }
  }, [user]);

  const handleInterestToggle = (country: string) => {
    if (selectedInterests.includes(country)) {
      setSelectedInterests(selectedInterests.filter((c) => c !== country));
    } else {
      setSelectedInterests([...selectedInterests, country]);
    }
  };

  const handleUpdatePreferences = async (e: React.FormEvent) => {
    e.preventDefault();
    setUpdating(true);
    setNotice(null);

    const success = await updateUserPreferences(purpose, selectedInterests);
    setUpdating(false);

    if (success) {
      setNotice("Preferences updated successfully!");
      setTimeout(() => setNotice(null), 3000);
    } else {
      setNotice("Failed to update preferences. Try again.");
    }
  };

  const handleRemoveFavorite = async (
    e: React.MouseEvent,
    countryId: string,
  ) => {
    e.preventDefault();
    e.stopPropagation();
    await toggleSaveCountry(countryId);
  };

  if (!user) {
    return (
      <div className="max-w-md mx-auto text-center py-20 px-4 space-y-4">
        <User className="h-12 w-12 text-accentGold mx-auto animate-pulse" />
        <h2 className="text-xl font-bold">
          Please log in to view your profile
        </h2>
        <Link
          to="/login"
          className="inline-flex px-6 py-2.5 bg-accentGold text-darkBg rounded-xl text-xs font-bold shadow-glow-gold"
        >
          Sign In
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 flex-grow relative">
      <div className="absolute top-10 right-10 w-96 h-96 bg-accentGold/3 rounded-full filter blur-[120px] pointer-events-none"></div>

      {/* Profile Header */}
      <div className="glass-panel p-6 sm:p-8 rounded-3xl border border-white/5 shadow-xl mb-8 flex flex-col sm:flex-row items-center justify-between gap-6 relative z-10">
        <div className="flex items-center space-x-4">
          <div className="w-16 h-16 rounded-2xl bg-gradient-to-r from-accentGold to-accentGold-dark text-darkBg font-extrabold text-2xl flex items-center justify-center shadow-glow-gold">
            {user.name.slice(0, 2).toUpperCase()}
          </div>
          <div className="space-y-1">
            <h1 className="text-2xl sm:text-3xl font-extrabold text-white">
              {user.name}
            </h1>
            <p className="text-xs text-gray-400">{user.email}</p>
            <div className="flex flex-wrap gap-1.5 pt-1.5">
              <span className="text-[9px] uppercase font-bold text-accentGold tracking-wider px-2 py-0.5 bg-accentGold/10 rounded">
                Purpose: {user.purpose}
              </span>
              {user.interests &&
                user.interests.map((interest, idx) => (
                  <span
                    key={idx}
                    className="text-[9px] uppercase font-bold text-accentEmerald tracking-wider px-2 py-0.5 bg-accentEmerald/10 rounded"
                  >
                    {interest}
                  </span>
                ))}
            </div>
          </div>
        </div>

        <button
          onClick={logout}
          className="flex items-center space-x-1.5 px-4 py-2.5 rounded-xl text-xs font-semibold text-red-400 hover:text-red-300 hover:bg-red-500/10 border border-transparent hover:border-red-500/20 transition-all shrink-0 cursor-pointer"
        >
          <LogOut className="h-4 w-4" />
          <span>Sign Out</span>
        </button>
      </div>

      {/* Main Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Stats Column */}
        <div className="lg:col-span-1 space-y-6">
          <h2 className="text-lg font-bold border-l-2 border-accentGold pl-3 mb-4">
            Your Overview
          </h2>

          <div className="glass-panel p-6 rounded-3xl border border-white/5 space-y-5 shadow-lg">
            {/* Saved Countries Count */}
            <div className="flex items-center justify-between p-4 bg-white/5 border border-white/5 rounded-2xl">
              <div className="flex items-center space-x-2.5">
                <Compass className="h-5 w-5 text-accentGold" />
                <span className="text-xs font-semibold text-white">
                  Saved Countries
                </span>
              </div>
              <span className="text-lg font-extrabold text-accentGold">
                {user.savedCountries ? user.savedCountries.length : 0}
              </span>
            </div>

            {/* Account Status */}
            <div className="p-4 bg-white/5 border border-white/5 rounded-2xl space-y-1">
              <span className="text-[10px] uppercase font-bold text-gray-400 tracking-wider">
                Account Status
              </span>
              <p className="text-xs text-accentEmerald font-semibold">
                Active Cosmophilera Member
              </p>
            </div>

            {/* Refresh Sync */}
            <button
              onClick={refreshProfile}
              className="w-full flex items-center justify-center space-x-1.5 px-3 py-2 bg-white/5 hover:bg-white/10 rounded-xl text-[10px] font-bold text-gray-400 hover:text-white transition-all uppercase tracking-wider cursor-pointer"
            >
              <RefreshCw className="h-3.5 w-3.5" />
              <span>Sync Dashboard</span>
            </button>
          </div>
        </div>

        {/* Saved Items and Settings */}
        <div className="lg:col-span-2 space-y-8">
          {/* Favorites List */}
          <div className="space-y-4">
            <h2 className="text-lg font-bold border-l-2 border-accentGold pl-3">
              Favorited Countries
            </h2>

            {user.savedCountries && user.savedCountries.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {user.savedCountries.map((country: SavedCountry) => (
                  <Link
                    key={country._id}
                    to={`/explore/${country._id}`}
                    className="group flex items-center space-x-3.5 p-3.5 bg-darkBg/60 border border-white/5 hover:border-accentGold/20 rounded-2xl hover:shadow-glow-gold hover:-translate-y-0.5 transition-all duration-300 relative overflow-hidden"
                  >
                    <img
                      src={country.image}
                      alt={country.name}
                      className="w-14 h-14 object-cover rounded-xl border border-white/10 shrink-0"
                    />
                    <div className="space-y-0.5 min-w-0 flex-grow">
                      <h4 className="text-sm font-bold text-white group-hover:text-accentGold transition-colors truncate">
                        {country.name}
                      </h4>
                      <span className="text-[9px] uppercase font-bold text-gray-500 tracking-wider block">
                        {country.region}
                      </span>
                    </div>

                    <button
                      onClick={(e) => handleRemoveFavorite(e, country._id)}
                      className="p-2 text-gray-500 hover:text-red-500 rounded-lg hover:bg-red-500/10 shrink-0 transition-colors"
                    >
                      <Heart className="h-4 w-4 text-red-500 fill-current" />
                    </button>
                  </Link>
                ))}
              </div>
            ) : (
              <div className="text-center py-10 glass-panel rounded-3xl border border-white/5 space-y-3">
                <span className="h-8 w-8 text-gray-600 mx-auto inline-block">
                  🧭
                </span>
                <p className="text-xs text-gray-400">
                  You haven't saved any countries yet.
                </p>
                <Link
                  to="/explore"
                  className="inline-flex text-xs font-bold text-accentGold hover:underline"
                >
                  Browse Countries
                </Link>
              </div>
            )}
          </div>

          {/* Preferences Settings Form */}
          <div className="space-y-4">
            <h2 className="text-lg font-bold border-l-2 border-accentGold pl-3">
              Update Preferences
            </h2>

            <form
              onSubmit={handleUpdatePreferences}
              className="glass-panel p-6 rounded-3xl border border-white/5 space-y-5 shadow-lg"
            >
              {/* Notice */}
              {notice && (
                <div className="p-3 bg-white/5 border border-white/5 rounded-xl text-center text-xs text-accentGold">
                  {notice}
                </div>
              )}

              {/* Purpose */}
              <div className="space-y-2">
                <label className="text-xs font-semibold text-gray-400">
                  Onboarding Purpose
                </label>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                  {purposes.map((p) => (
                    <button
                      type="button"
                      key={p}
                      onClick={() => setPurpose(p)}
                      className={`px-3 py-2 rounded-xl text-[10px] sm:text-xs font-bold border transition-all ${
                        purpose === p
                          ? "border-accentGold bg-accentGold/10 text-accentGold"
                          : "border-white/5 bg-darkBg text-gray-400 hover:text-white"
                      }`}
                    >
                      {p}
                    </button>
                  ))}
                </div>
              </div>

              {/* Interests */}
              <div className="space-y-2">
                <label className="text-xs font-semibold text-gray-400">
                  Favorite Culture Focus
                </label>
                <div className="flex flex-wrap gap-2">
                  {countriesList.map((country) => {
                    const selected = selectedInterests.includes(country);
                    return (
                      <button
                        type="button"
                        key={country}
                        onClick={() => handleInterestToggle(country)}
                        className={`px-3.5 py-1.5 rounded-full text-[10px] font-semibold border transition-all ${
                          selected
                            ? "border-accentEmerald bg-accentEmerald/10 text-accentEmerald"
                            : "border-white/5 bg-darkBg text-gray-400 hover:text-white"
                        }`}
                      >
                        {country}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Action Button */}
              <div className="flex justify-end pt-2 border-t border-white/5">
                <button
                  type="submit"
                  disabled={updating}
                  className="px-6 py-2.5 bg-gradient-to-r from-accentGold to-accentGold-dark text-darkBg rounded-xl text-xs font-bold shadow-glow-gold hover:scale-[1.02] active:scale-[0.98] transition-all disabled:opacity-50 cursor-pointer"
                >
                  {updating ? "Saving Preferences..." : "Save Settings"}
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProfilePage;
