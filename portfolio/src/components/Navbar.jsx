import { useEffect, useState } from "react";
import { Sun, Moon, Menu, X } from "lucide-react";
import { Link as ScrollLink } from "react-scroll";
import { motion } from "framer-motion";

import {
  FaHome,
  FaUser,
  FaGraduationCap,
  FaProjectDiagram,
  FaLaptopCode,
  FaBriefcase,
} from "react-icons/fa";
import { GiDiploma } from "react-icons/gi";
import { MdEmail } from "react-icons/md";

const Navbar = () => {
  const [isDark, setIsDark] = useState(() => {
    try {
      const stored = localStorage.getItem("theme");
      if (stored) return stored === "dark";
      return window.matchMedia("(prefers-color-scheme: dark)").matches;
    } catch {
      return false;
    }
  });

  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    if (isDark) {
      document.documentElement.classList.add("dark");
      localStorage.setItem("theme", "dark");
    } else {
      document.documentElement.classList.remove("dark");
      localStorage.setItem("theme", "light");
    }
  }, [isDark]);

  const navLinks = [
    { to: "hero", label: "Home", icon: <FaHome /> },
    { to: "about", label: "About", icon: <FaUser /> },
    { to: "experience", label: "Experience", icon: <FaBriefcase /> },
    { to: "education", label: "Education", icon: <FaGraduationCap /> },
    { to: "skills", label: "Skills", icon: <FaLaptopCode /> },
    { to: "projects", label: "Projects", icon: <FaProjectDiagram /> },
    { to: "certifications", label: "Certifications", icon: <GiDiploma /> },
    { to: "contact", label: "Contact", icon: <MdEmail /> },
  ];

  return (
    <header className="fixed top-4 left-0 right-0 z-50 flex justify-center px-4">
      <nav
        className={`w-full max-w-6xl px-6 py-3.5 rounded-full backdrop-blur-xl border
                   shadow-2xl flex justify-between items-center transition-all duration-500
                   ${
                     isDark
                       ? "bg-slate-900/70 border-white/10 shadow-blue-950/40 text-white"
                       : "bg-white/80 border-gray-200/80 shadow-gray-200/50 text-gray-800"
                   }`}
      >
        {/* Logo - Clean text without gradient */}
        <ScrollLink
          to="hero"
          smooth={true}
          duration={600}
          offset={-90}
          className="cursor-pointer text-lg md:text-xl font-black tracking-wider flex items-center gap-2"
        >
          <span className="text-blue-600 dark:text-blue-400">
            Devaseesh
          </span>
        </ScrollLink>

        {/* Desktop Links */}
        <div className="hidden lg:flex items-center gap-1">
          {navLinks.map(({ to, label, icon }) => (
            <ScrollLink
              key={to}
              to={to}
              smooth={true}
              duration={600}
              offset={-90}
              spy={true}
              className={`cursor-pointer flex items-center gap-1 text-sm font-medium px-2 py-1.5 rounded-full transition-all duration-300 hover:scale-105
                ${
                  isDark
                    ? "text-gray-300 hover:text-white hover:bg-white/10"
                    : "text-gray-700 hover:text-black hover:bg-black/5"
                }`}
              activeClass="!text-blue-500 font-semibold !bg-blue-500/10 border border-blue-500/20 shadow-sm"
            >
              <span className="text-base">{icon}</span>
              <span>{label}</span>
            </ScrollLink>
          ))}

          {/* Theme Toggle */}
          <motion.button
            whileHover={{ scale: 1.1, rotate: 15 }}
            whileTap={{ scale: 0.9 }}
            onClick={() => setIsDark((v) => !v)}
            className={`p-2 rounded-full transition-colors ml-2 ${
              isDark ? "bg-white/10 hover:bg-white/20" : "bg-black/5 hover:bg-black/10"
            }`}
            aria-label="Toggle theme"
          >
            {isDark ? (
              <Sun className="w-5 h-5 text-amber-400" />
            ) : (
              <Moon className="w-5 h-5 text-indigo-600" />
            )}
          </motion.button>
        </div>

        {/* Mobile Buttons */}
        <div className="lg:hidden flex items-center gap-2">
          <button
            onClick={() => setIsDark((v) => !v)}
            className="p-2 rounded-full hover:bg-blue-500/20 transition-colors"
            aria-label="Toggle theme"
          >
            {isDark ? (
              <Sun className="w-5 h-5 text-amber-400" />
            ) : (
              <Moon className="w-5 h-5 text-indigo-600" />
            )}
          </button>

          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="p-2 rounded-xl hover:bg-blue-500/20 transition-colors"
            aria-label="Toggle menu"
          >
            {menuOpen ? (
              <X className="w-6 h-6 text-gray-200 dark:text-white" />
            ) : (
              <Menu className="w-6 h-6 text-gray-200 dark:text-white" />
            )}
          </button>
        </div>
      </nav>

      {/* Mobile Dropdown */}
      <div
        className={`fixed top-20 left-4 right-4 p-6 rounded-2xl flex flex-col items-center lg:hidden
                   transform transition-all duration-300 ease-in-out z-40 backdrop-blur-2xl border shadow-2xl
                   ${
                     menuOpen
                       ? "opacity-100 translate-y-0"
                       : "opacity-0 -translate-y-4 pointer-events-none"
                   }
                   ${
                     isDark
                       ? "bg-slate-900/90 border-white/10 text-white"
                       : "bg-white/95 border-gray-200 text-gray-800"
                   }`}
      >
        <div className="w-full flex flex-col gap-3">
          {navLinks.map(({ to, label, icon }) => (
            <ScrollLink
              key={to}
              to={to}
              smooth={true}
              duration={600}
              offset={-90}
              spy={true}
              className={`cursor-pointer flex items-center gap-3 text-base font-medium p-3 rounded-xl transition-all
                ${
                  isDark
                    ? "text-gray-200 hover:bg-white/10 hover:text-blue-400"
                    : "text-gray-800 hover:bg-black/5 hover:text-blue-600"
                }`}
              activeClass="!text-blue-500 font-bold !bg-blue-500/10 border border-blue-500/20"
              onClick={() => setMenuOpen(false)}
            >
              <span className="text-xl">{icon}</span>
              <span>{label}</span>
            </ScrollLink>
          ))}
        </div>
      </div>
    </header>
  );
};

export default Navbar;
