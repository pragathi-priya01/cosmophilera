import React from "react";
import { Link } from "react-router-dom";
import { Globe, Heart } from "lucide-react";

const Footer: React.FC = () => {
  return (
    <footer className="mt-auto border-t border-white/5 bg-[rgba(var(--darkBg),0.8)] backdrop-blur-md">
      <div className="max-w-7xl mx-auto px-4 py-8 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Brand Col */}
          <div className="flex flex-col space-y-3">
            <Link
              to="/"
              className="flex items-center space-x-2 text-white group"
            >
              <Globe className="h-6 w-6 text-[var(--accentGold)] group-hover:rotate-12 transition-transform duration-300" />
              <span className="text-lg font-extrabold tracking-widest font-sans text-[color:theme(colors.accentGold)]">
                COSMOPHILERA
              </span>
            </Link>
            <p className="text-xs text-gray-400 max-w-sm">
              An AI-powered cultural intelligence platform. Our mission is to
              foster deep respect, empathy, and positive communication across
              diverse societies worldwide.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-sm font-semibold text-accentGold tracking-wider uppercase mb-3">
              Explore Platform
            </h3>
            <ul className="space-y-2 text-xs">
              <li>
                <Link
                  to="/explore"
                  className="text-gray-400 hover:text-white transition-all"
                >
                  Country Hub
                </Link>
              </li>
              <li>
                <Link
                  to="/compare"
                  className="text-gray-400 hover:text-white transition-all"
                >
                  Culture Compare
                </Link>
              </li>
              <li>
                <Link
                  to="/ai-assistant"
                  className="text-gray-400 hover:text-white transition-all"
                >
                  Country Intelligence AI
                </Link>
              </li>
            </ul>
          </div>

          {/* Core Values */}
          <div>
            <h3 className="text-sm font-semibold text-accentGold tracking-wider uppercase mb-3">
              Philosophical Core
            </h3>
            <p className="text-xs text-gray-400 leading-relaxed">
              "Atithi Devo Bhava" — "Wa" — "Omotenashi" — "La Dolce Vita".
              Cosmophilera is built to help global citizens understand,
              appreciate, and preserve these timeless cultural wisdoms.
            </p>
          </div>
        </div>

        <div className="mt-8 border-t border-white/5 pt-6 flex flex-col sm:flex-row items-center justify-between text-xs text-gray-400">
          <p>
            &copy; {new Date().getFullYear()} Cosmophilera. All rights reserved.
          </p>
          <p className="flex items-center mt-2 sm:mt-0">
            Made with{" "}
            <Heart className="h-3.5 w-3.5 text-red-500 fill-current mx-1 animate-pulse" />{" "}
            for global unity & empathy.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
