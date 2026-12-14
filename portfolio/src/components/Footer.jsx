import React from "react";
import { FaGithub, FaLinkedin, FaArrowUp } from "react-icons/fa";
import { MdEmail } from "react-icons/md";
import { SiCredly } from "react-icons/si";

const socials = [
  { name: "GitHub", icon: <FaGithub />, link: "https://github.com/DevaseeshKumar", color: "#a78bfa" },
  { name: "LinkedIn", icon: <FaLinkedin />, link: "https://www.linkedin.com/in/sonti-devaseesh-kumar/", color: "#60a5fa" },
  { name: "Email", icon: <MdEmail />, link: "mailto:devaseesh.sonti2005@gmail.com", color: "#f87171" },
  { name: "Credly", icon: <SiCredly />, link: "https://www.credly.com/users/sonti-devaseesh-kumar", color: "#38bdf8" },
];

const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="relative py-8 px-6 text-center bg-slate-900/60 dark:bg-black/50 backdrop-blur-xl border-t border-white/10 text-white transition-all">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">

        {/* Left Info */}
        <div className="text-left space-y-1">
          <p className="text-base font-bold text-blue-500 dark:text-blue-400">
            Sonti Devaseesh Kumar
          </p>
          <p className="text-xs text-gray-400">
            Full Stack Developer
          </p>
        </div>

        {/* Social Icons */}
        <div className="flex items-center gap-4">
          {socials.map((social, index) => (
            <a
              key={index}
              href={social.link}
              target="_blank"
              rel="noopener noreferrer"
              className="text-xl p-2.5 rounded-full bg-white/10 dark:bg-white/5 hover:bg-white/20 border border-white/10 transition-all duration-300"
              style={{ color: social.color }}
              aria-label={social.name}
            >
              {social.icon}
            </a>
          ))}
        </div>

        {/* Back to top button */}
        <div className="flex items-center gap-4">
          <button
            onClick={scrollToTop}
            className="flex items-center gap-2 px-4 py-2 rounded-full bg-blue-500/10 border border-blue-500/20 hover:bg-blue-500/20 text-blue-400 text-xs font-semibold transition-all"
          >
            <span>Back to top</span>
            <FaArrowUp className="text-xs" />
          </button>
        </div>
      </div>

      <div className="mt-6 pt-4 border-t border-white/5 text-xs text-gray-400">
        © {new Date().getFullYear()} Devaseesh Kumar. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;
