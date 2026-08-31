import React, { useState } from "react";
import { Link } from "react-router-dom";
import {
  Globe,
  Lock,
  Mail,
  User,
  AlertTriangle,
  ChevronRight,
  Compass,
} from "lucide-react";
import { useAuth } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";

const SignupPage: React.FC = () => {
  const { register } = useAuth();
  const navigate = useNavigate();

  // Form states
  const [step, setStep] = useState(1);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [purpose, setPurpose] = useState("Travel");
  const [interests, setInterests] = useState<string[]>([]);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const countriesList = ["Japan", "India", "Brazil", "Italy", "Morocco"];
  const purposes = [
    {
      id: "Travel",
      label: "Leisure Travel",
      desc: "Exploring values, foods, and local sights.",
    },
    {
      id: "Study abroad",
      label: "Study Abroad",
      desc: "Understanding student lifestyles and greetings.",
    },
    {
      id: "Work",
      label: "Expatriate Work",
      desc: "Adapting to office norms and long-term habits.",
    },
    {
      id: "Business",
      label: "Business Trips",
      desc: "Mastering meetings, cards, and corporate behavior.",
    },
  ];

  const handleInterestToggle = (country: string) => {
    if (interests.includes(country)) {
      setInterests(interests.filter((c) => c !== country));
    } else {
      setInterests([...interests, country]);
    }
  };

  const handleNextStep = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (step === 1) {
      if (!name || !email || !password) {
        setError("Please fill in all basic fields");
        return;
      }
      if (password.length < 6) {
        setError("Password must be at least 6 characters long");
        return;
      }
      setStep(2);
    }
  };

  const handleSubmit = async () => {
    setError(null);
    setLoading(true);
    const result = await register(name, email, password, purpose, interests);
    setLoading(false);

    if (result.success) {
      navigate("/explore");
    } else {
      setError(result.message || "Error occurred during registration");
      setStep(1); // Go back to first step to display error
    }
  };

  return (
    <div className="min-h-[85vh] flex items-center justify-center px-4 py-10 relative">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[550px] h-[550px] bg-accentEmerald/5 rounded-full filter blur-[120px] pointer-events-none"></div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="w-full max-w-xl glass-panel p-8 rounded-3xl border border-white/5 shadow-2xl relative z-10"
      >
        {/* Step Indicator */}
        <div className="flex items-center justify-center space-x-2 mb-6">
          <div
            className={`h-1.5 w-10 rounded-full transition-all ${step >= 1 ? "bg-accentGold" : "bg-white/10"}`}
          ></div>
          <div
            className={`h-1.5 w-10 rounded-full transition-all ${step >= 2 ? "bg-accentGold" : "bg-white/10"}`}
          ></div>
        </div>

        {error && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            className="mb-6 p-3 rounded-lg bg-red-500/10 border border-red-500/30 flex items-start space-x-2 text-red-400 text-xs"
          >
            <AlertTriangle className="h-4 w-4 shrink-0 mt-0.5" />
            <span>{error}</span>
          </motion.div>
        )}

        {step === 1 ? (
          <form onSubmit={handleNextStep} className="space-y-6">
            <div className="text-center mb-6 space-y-2">
              <div className="inline-flex p-3 bg-accentGold/10 rounded-xl mb-2">
                <Globe className="h-6 w-6 text-accentGold" />
              </div>
              <h2 className="text-2xl font-bold font-sans text-white">
                Create Your Profile
              </h2>
              <p className="text-xs text-gray-400">
                Step 1 of 2: Let's get to know you
              </p>
            </div>

            {/* Name */}
            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-gray-400">
                Full Name
              </label>
              <div className="relative">
                <span className="absolute inset-y-0 left-0 pl-3.5 flex items-center text-gray-500">
                  <User className="h-4 w-4" />
                </span>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="John Doe"
                  className="w-full pl-10 pr-4 py-3 bg-darkBg/60 border border-white/10 rounded-xl text-sm focus:outline-none focus:border-accentGold transition-colors text-white"
                />
              </div>
            </div>

            {/* Email */}
            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-gray-400">
                Email Address
              </label>
              <div className="relative">
                <span className="absolute inset-y-0 left-0 pl-3.5 flex items-center text-gray-500">
                  <Mail className="h-4 w-4" />
                </span>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  className="w-full pl-10 pr-4 py-3 bg-darkBg/60 border border-white/10 rounded-xl text-sm focus:outline-none focus:border-accentGold transition-colors text-white"
                />
              </div>
            </div>

            {/* Password */}
            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-gray-400">
                Password
              </label>
              <div className="relative">
                <span className="absolute inset-y-0 left-0 pl-3.5 flex items-center text-gray-500">
                  <Lock className="h-4 w-4" />
                </span>
                <input
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full pl-10 pr-4 py-3 bg-darkBg/60 border border-white/10 rounded-xl text-sm focus:outline-none focus:border-accentGold transition-colors text-white"
                />
              </div>
            </div>

            {/* Next Button */}
            <button
              type="submit"
              className="w-full flex items-center justify-center space-x-1.5 bg-gradient-to-r from-accentGold to-accentGold-dark text-darkBg py-3 rounded-xl font-bold text-sm shadow-glow-gold hover:scale-[1.01] active:scale-[0.99] transition-all cursor-pointer"
            >
              <span>Continue Onboarding</span>
              <ChevronRight className="h-4 w-4" />
            </button>
          </form>
        ) : (
          <div className="space-y-6">
            <div className="text-center mb-6 space-y-2">
              <div className="inline-flex p-3 bg-accentEmerald/10 rounded-xl mb-2">
                <Compass className="h-6 w-6 text-accentEmerald" />
              </div>
              <h2 className="text-2xl font-bold font-sans text-white">
                Select Your Focus
              </h2>
              <p className="text-xs text-gray-400">
                Step 2 of 2: Personalize your cultural dashboard
              </p>
            </div>

            {/* Purpose */}
            <div className="space-y-2.5">
              <label className="text-xs font-semibold text-gray-400">
                What is your primary purpose?
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {purposes.map((p) => (
                  <button
                    key={p.id}
                    onClick={() => setPurpose(p.id)}
                    className={`p-4 rounded-xl border text-left transition-all ${
                      purpose === p.id
                        ? "border-accentGold bg-accentGold/5 text-white"
                        : "border-white/10 bg-darkBg/40 text-gray-300 hover:border-white/20"
                    }`}
                  >
                    <h4 className="text-xs font-bold uppercase tracking-wider">
                      {p.label}
                    </h4>
                    <p className="text-[10px] text-gray-400 mt-1">{p.desc}</p>
                  </button>
                ))}
              </div>
            </div>

            {/* Interests */}
            <div className="space-y-2.5">
              <label className="text-xs font-semibold text-gray-400">
                Which cultures interest you most? (Select multiple)
              </label>
              <div className="flex flex-wrap gap-2">
                {countriesList.map((country) => {
                  const selected = interests.includes(country);
                  return (
                    <button
                      key={country}
                      onClick={() => handleInterestToggle(country)}
                      className={`px-4 py-2 rounded-full text-xs font-medium border transition-all ${
                        selected
                          ? "border-accentEmerald bg-accentEmerald/10 text-accentEmerald"
                          : "border-white/10 bg-darkBg/40 text-gray-400 hover:border-white/20"
                      }`}
                    >
                      {country}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Actions */}
            <div className="flex space-x-3 pt-4">
              <button
                type="button"
                onClick={() => setStep(1)}
                className="w-1/3 glass-panel border border-white/10 text-gray-300 hover:bg-white/5 py-3 rounded-xl text-sm font-semibold"
              >
                Back
              </button>
              <button
                type="button"
                onClick={handleSubmit}
                disabled={loading}
                className="w-2/3 bg-gradient-to-r from-accentGold to-accentGold-dark text-darkBg py-3 rounded-xl font-bold text-sm shadow-glow-gold hover:scale-[1.01] active:scale-[0.99] disabled:opacity-50 transition-all"
              >
                {loading ? (
                  <div className="flex items-center justify-center space-x-2">
                    <div className="w-4 h-4 border-2 border-darkBg border-t-transparent rounded-full animate-spin"></div>
                    <span>Initializing...</span>
                  </div>
                ) : (
                  "Launch Cosmophilera"
                )}
              </button>
            </div>
          </div>
        )}

        <div className="text-center mt-6 text-xs text-gray-400">
          Already have an account?{" "}
          <Link
            to="/login"
            className="text-accentGold hover:underline font-semibold"
          >
            Sign In
          </Link>
        </div>
      </motion.div>
    </div>
  );
};

export default SignupPage;
