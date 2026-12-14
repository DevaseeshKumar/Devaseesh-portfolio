import React from "react";
import { Typewriter } from "react-simple-typewriter";
import { motion } from "framer-motion";
import { FaGithub, FaLinkedin, FaReact, FaNodeJs, FaJs } from "react-icons/fa";
import { SiMongodb, SiTypescript } from "react-icons/si";
import profileImage from "../assets/Spider.jpg";

const techBadges = [
  { icon: <FaReact className="text-cyan-400" />, label: "React", position: "-top-3 -left-3" },
  { icon: <FaNodeJs className="text-green-500" />, label: "Node.js", position: "top-1/4 -right-6" },
  { icon: <FaJs className="text-yellow-400" />, label: "JS", position: "-bottom-2 -left-2" },
  { icon: <SiMongodb className="text-emerald-500" />, label: "MongoDB", position: "bottom-1/3 -left-8" },
  { icon: <SiTypescript className="text-blue-400" />, label: "TypeScript", position: "-top-4 right-6" },
];

const Hero = () => {
  return (
    <section className="relative min-h-[90vh] flex items-center justify-center px-6 md:px-20 overflow-hidden pt-24 pb-16">

      {/* Background Glow */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl pointer-events-none" />

      {/* Hero content */}
      <div className="grid md:grid-cols-2 gap-12 lg:gap-16 items-center w-full max-w-7xl mx-auto relative z-10">

        {/* LEFT TEXT */}
        <motion.div
          initial={{ opacity: 0, x: -60 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="space-y-6 text-left"
        >
          {/* Status Badge */}
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full
                       bg-blue-500/10 dark:bg-blue-400/10 border border-blue-500/20 dark:border-blue-400/20
                       text-blue-600 dark:text-blue-400 text-xs sm:text-sm font-semibold tracking-wide"
          >
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            Open for Full Stack Opportunities
          </motion.div>

          <h1 className="text-4xl sm:text-6xl font-black tracking-tight leading-tight text-gray-900 dark:text-white">
            Hi, I'm{" "}
            <span className="text-blue-600 dark:text-blue-400">
              Devaseesh
            </span>
          </h1>

          <h2 className="text-xl sm:text-3xl font-bold text-blue-600 dark:text-blue-300 h-10">
            <Typewriter
              words={["Software Engineer"]}
              loop={false}
              cursor
              cursorStyle="|"
              typeSpeed={70}
              deleteSpeed={50}
              delaySpeed={1800}
            />
          </h2>

          <p className="text-base sm:text-lg text-gray-600 dark:text-gray-300 leading-relaxed max-w-xl">
            Software engineer with internship experience in backend development, accessibility testing, and automation. I build full-stack applications with role-based access and database-driven workflows.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-wrap items-center gap-4 pt-4">
            <motion.a
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              href="#projects"
              onClick={(e) => {
                e.preventDefault();
                const target = document.querySelector("#projects");
                if (target) target.scrollIntoView({ behavior: "smooth" });
              }}
              className="px-7 py-3.5 rounded-full font-bold text-white bg-blue-600 hover:bg-blue-700 dark:bg-blue-500 dark:hover:bg-blue-600 shadow-xl transition-all duration-300"
            >
              View Projects
            </motion.a>

            <motion.a
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              href="/Devaseesh_Kumar_Resume.pdf"
              download
              className="px-7 py-3.5 rounded-full font-bold text-blue-600 dark:text-blue-300
                         border border-blue-500 dark:border-blue-400 hover:bg-blue-50 dark:hover:bg-blue-950/40
                         shadow-lg transition-all duration-300"
            >
              Download Resume
            </motion.a>
          </div>

          {/* Social Links & Quick Stats */}
          <div className="flex items-center gap-6 pt-6 border-t border-gray-200 dark:border-white/10">
            <div className="flex items-center gap-4 text-2xl">
              <motion.a
                whileHover={{ scale: 1.25, rotate: 6 }}
                href="https://github.com/DevaseeshKumar"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-700 dark:text-gray-300 hover:text-blue-500 transition-colors"
                aria-label="GitHub Profile"
              >
                <FaGithub />
              </motion.a>

              <motion.a
                whileHover={{ scale: 1.25, rotate: -6 }}
                href="https://www.linkedin.com/in/sonti-devaseesh-kumar/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-700 dark:text-gray-300 hover:text-blue-500 transition-colors"
                aria-label="LinkedIn Profile"
              >
                <FaLinkedin />
              </motion.a>
            </div>

            <div className="h-6 w-[1px] bg-gray-300 dark:bg-white/20" />

            <div className="flex items-center gap-4 text-xs sm:text-sm text-gray-600 dark:text-gray-400">
              <div>
                <span className="font-bold text-blue-600 dark:text-blue-400 text-base">9.56</span> CGPA
              </div>
              <div>•</div>
              <div>
                <span className="font-bold text-purple-600 dark:text-purple-400 text-base">2026</span> Graduate
              </div>
            </div>
          </div>
        </motion.div>

        {/* RIGHT PROFILE IMAGE */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="flex justify-center relative my-8 md:my-0"
        >
          <div className="relative">
            {/* Avatar Container - Clean solid border, NO gradient ring */}
            <motion.div
              animate={{ y: [0, -12, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              className="relative z-10"
            >
              <img
                src={profileImage}
                alt="Devaseesh Kumar Profile"
                className="w-72 h-72 sm:w-80 sm:h-80 object-cover object-[center_45%] rounded-full shadow-2xl
                           border-4 border-blue-500 dark:border-blue-400"
              />
            </motion.div>

            {/* Skill Badges around Profile */}
            {techBadges.map((badge, idx) => (
              <motion.div
                key={idx}
                animate={{ y: [0, idx % 2 === 0 ? -8 : 8, 0] }}
                transition={{ duration: 3 + idx * 0.5, repeat: Infinity, ease: "easeInOut" }}
                className={`absolute z-20 ${badge.position} flex items-center gap-1.5 px-3 py-1.5 rounded-full
                           bg-white/90 dark:bg-slate-900/90 border border-gray-200 dark:border-slate-700
                           shadow-xl backdrop-blur-md text-xs font-semibold text-gray-800 dark:text-white pointer-events-none`}
              >
                <span className="text-base sm:text-lg">{badge.icon}</span>
                <span>{badge.label}</span>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
