import React from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  Globe,
  Columns,
  HeartHandshake,
  Compass,
  Sparkles,
} from "lucide-react";

const LandingPage: React.FC = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
      },
    },
  };

  const itemVariants = {
    hidden: { y: 30, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
    },
  };

  const features = [
    {
      name: "Country Discovery Hub",
      desc: "Deeply explore value structures, dining manners, greetings, and traditional taboos for diverse societies.",
      icon: Compass,
      link: "/explore",
      color: "border-accentGold/20 hover:border-accentGold shadow-glow-gold",
    },
    {
      name: "Culture Comparison",
      desc: "Select two countries side-by-side to understand comparative dining rules, work norms, and social behaviors.",
      icon: Columns,
      link: "/compare",
      color:
        "border-accentEmerald/20 hover:border-accentEmerald shadow-glow-emerald",
    },
    {
      name: "Country Intelligence AI",
      desc: "Ask complex travel queries, work culture rules, study opportunities, and local custom tips to our specialized guide.",
      icon: Sparkles,
      link: "/ai-assistant",
      color: "border-accentGold/20 hover:border-accentGold shadow-glow-gold",
    },
  ];

  return (
    <div className="relative overflow-hidden min-h-screen flex flex-col justify-center">
      {/* Background glow orbs */}
      <div className="absolute top-1/4 left-1/4 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-accentGold/5 rounded-full filter blur-[100px] pointer-events-none"></div>
      <div className="absolute bottom-1/4 right-1/4 translate-x-1/2 translate-y-1/2 w-96 h-96 bg-accentEmerald/5 rounded-full filter blur-[100px] pointer-events-none"></div>

      {/* Hero Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 relative z-10 flex-grow flex flex-col justify-center">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="text-center max-w-4xl mx-auto space-y-8"
        >
          <motion.div
            variants={itemVariants}
            className="inline-flex items-center space-x-2 bg-white/5 border border-white/10 px-4 py-1.5 rounded-full text-xs font-semibold tracking-wider text-accentGold uppercase"
          >
            <HeartHandshake className="h-4 w-4" />
            <span>Bridging Worlds with Cultural Intelligence</span>
          </motion.div>

          <motion.h1
            variants={itemVariants}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="text-4xl sm:text-6xl font-extrabold tracking-tight leading-none bg-clip-text text-transparent bg-gradient-to-b from-white via-gray-100 to-gray-400 font-sans"
          >
            Don't Just Travel.
            <br />
            <span className="text-accentGold">Understand and Respect.</span>
          </motion.h1>

          <motion.p
            variants={itemVariants}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="text-lg sm:text-xl text-gray-400 font-light leading-relaxed max-w-2xl mx-auto"
          >
            Cosmophilera is an AI-powered interactive museum and cultural
            discovery guide. Master dining etiquettes, avoid social taboos, and
            communicate respectfully before entering a new society.
          </motion.p>

          <motion.div
            variants={itemVariants}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4"
          >
            <Link
              to="/explore"
              className="w-full sm:w-auto bg-gradient-to-r from-accentGold to-accentGold-dark text-darkBg px-8 py-4 rounded-xl text-base font-bold shadow-glow-gold hover:scale-105 active:scale-95 transition-all text-center"
            >
              Start Exploring Countries
            </Link>
            <Link
              to="/ai-assistant"
              className="w-full sm:w-auto glass-panel hover:bg-white/5 border border-white/10 px-8 py-4 rounded-xl text-base font-bold text-white hover:scale-105 active:scale-95 transition-all text-center"
            >
              Ask AI Assistant
            </Link>
          </motion.div>
        </motion.div>

        {/* Feature Cards Grid */}
        <div className="mt-32">
          <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
            <h2 className="text-2xl sm:text-4xl font-bold font-sans">
              Discover Cosmophilera
            </h2>
            <p className="text-sm sm:text-base text-gray-400">
              Interactive modules built to raise your cultural awareness and
              communications skills.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {features.map((feat, idx) => {
              const Icon = feat.icon;
              return (
                <motion.div
                  key={feat.name}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.1, duration: 0.6 }}
                  className={`glass-panel p-6 rounded-2xl flex flex-col justify-between group transition-all duration-300 border hover:-translate-y-1 ${feat.color}`}
                >
                  <div>
                    <div className="p-3 bg-white/5 w-fit rounded-xl mb-4 group-hover:scale-110 transition-transform duration-300">
                      <Icon className="h-6 w-6 text-accentGold" />
                    </div>
                    <h3 className="text-lg font-bold mb-2 text-white">
                      {feat.name}
                    </h3>
                    <p className="text-xs text-gray-400 leading-relaxed mb-6">
                      {feat.desc}
                    </p>
                  </div>
                  <Link
                    to={feat.link}
                    className="text-xs font-semibold text-accentGold group-hover:text-accentGold-light flex items-center space-x-1"
                  >
                    <span>Launch Module</span>
                    <span>&rarr;</span>
                  </Link>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* Philosophy Block */}
        <div className="mt-32 mb-12 py-16 px-6 sm:px-12 rounded-3xl glass-panel relative border border-white/5 overflow-hidden">
          <div className="absolute -right-20 -bottom-20 w-80 h-80 bg-accentGold/5 rounded-full filter blur-[80px]"></div>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <span className="text-xs font-semibold text-accentGold uppercase tracking-wider">
                Mission Statement
              </span>
              <h2 className="text-2xl sm:text-4xl font-bold font-sans">
                Why Cultural Intelligence Matters
              </h2>
              <p className="text-sm text-gray-400 leading-relaxed">
                Traditional travel platforms emphasize booking, hotels, and
                tourist attractions. But the most memorable travel experiences
                rely on personal connections, empathy, and respect.
              </p>
              <p className="text-sm text-gray-400 leading-relaxed">
                By understanding why a bow is deep, why dining is shared in
                communal dishes, or what gestures carry offensive history, we
                bridge boundaries and make every exchange authentic and
                peaceful.
              </p>
            </div>
            <div className="relative flex justify-center items-center">
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ repeat: Infinity, duration: 40, ease: "linear" }}
                className="w-64 h-64 sm:w-80 sm:h-80 rounded-full border border-dashed border-accentGold/20 flex items-center justify-center relative"
              >
                <div className="w-48 h-48 sm:w-60 sm:h-60 rounded-full border border-dashed border-accentEmerald/20 flex items-center justify-center">
                  <Globe className="w-24 h-24 sm:w-32 sm:h-32 text-accentGold/40 animate-float" />
                </div>
                {/* floating labels */}
                <div className="absolute top-4 left-4 bg-darkBg border border-accentGold/20 px-3 py-1 rounded-full text-[10px] text-accentGold font-bold">
                  Wa (和)
                </div>
                <div className="absolute bottom-6 right-2 bg-darkBg border border-accentEmerald/20 px-3 py-1 rounded-full text-[10px] text-accentEmerald font-bold">
                  Namaste
                </div>
                <div className="absolute top-1/2 right-4 bg-darkBg border border-accentGold/20 px-3 py-1 rounded-full text-[10px] text-accentGold font-bold">
                  Omotenashi
                </div>
                <div className="absolute bottom-4 left-6 bg-darkBg border border-white/10 px-3 py-1 rounded-full text-[10px] text-gray-300 font-bold">
                  La Dolce Vita
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LandingPage;
