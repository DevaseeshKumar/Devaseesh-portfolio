import React from "react";
import { motion } from "framer-motion";
import { ExternalLink, CheckCircle } from "lucide-react";
import { FaAws, FaRedhat } from "react-icons/fa";
import { SiMongodb } from "react-icons/si";
import CardSpaceBackground from "../components/CardSpaceBackground";

const certifications = [
  {
    title: "AWS Certified Cloud Practitioner",
    issuer: "Amazon Web Services",
    year: "May 2024",
    link: "https://www.credly.com/badges/c28c36e2-1f17-4baa-a3e2-f6857babf324/public_url",
    icon: <FaAws className="text-amber-400" />,
    color: "#f59e0b",
  },
  {
    title: "Red Hat Certified Enterprise Application Developer",
    issuer: "Red Hat",
    year: "2024",
    link: "https://www.credly.com/badges/ac9bc7ec-e903-4c89-b78b-cedeeee3a636/public_url",
    icon: <FaRedhat className="text-red-500" />,
    color: "#ef4444",
  },
  {
    title: "AWS Certified Developer – Associate",
    issuer: "Amazon Web Services",
    year: "Jan 2025",
    link: "https://www.credly.com/badges/ba4e3379-bf2b-4b18-83cc-bcad1bd79633/public_url",
    icon: <FaAws className="text-amber-400" />,
    color: "#f59e0b",
  },
  {
    title: "MongoDB Certified Database Administrator",
    issuer: "MongoDB",
    year: "2025",
    link: "https://www.credly.com/badges/b0c321b1-1f09-45c2-878f-617e05c8b7ec/public_url",
    icon: <SiMongodb className="text-emerald-500" />,
    color: "#10b981",
  },
];

const Certifications = () => {
  return (
    <section id="certifications" className="relative min-h-screen px-4 sm:px-10 md:px-20 py-16 md:py-24 flex justify-center items-center bg-transparent">

      <motion.div
        className="relative z-10 w-full max-w-6xl rounded-3xl shadow-2xl border border-white/20 p-6 sm:p-12 md:p-16 flex flex-col gap-10 overflow-hidden bg-slate-900/40 dark:bg-black/30 backdrop-blur-xl"
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
        viewport={{ once: false, amount: 0.2 }}
      >
        <CardSpaceBackground />

        <div className="relative z-10 flex flex-col gap-10">
          {/* Header */}
          <div className="text-center space-y-3">
            <h2 className="text-3xl sm:text-5xl font-black text-gray-900 dark:text-white tracking-tight">
              Official <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-indigo-400 to-purple-400">Certifications</span>
            </h2>
            <p className="text-gray-600 dark:text-gray-400 text-sm sm:text-base max-w-xl mx-auto">
              Industry-recognized credentials validating expertise in Cloud, DevOps, & Enterprise Development.
            </p>
            <div className="w-24 h-1.5 bg-gradient-to-r from-blue-400 to-purple-500 mx-auto rounded-full" />
          </div>

          {/* Certifications Grid */}
          <div className="grid gap-6 md:grid-cols-2">
            {certifications.map((cert, index) => (
              <motion.a
                key={index}
                href={cert.link}
                target="_blank"
                rel="noopener noreferrer"
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                whileHover={{ y: -6, scale: 1.02 }}
                className="group relative p-6 sm:p-8 rounded-2xl bg-white/10 dark:bg-slate-900/50
                           shadow-xl border border-white/15 dark:border-white/10
                           backdrop-blur-xl transition-all duration-300 flex flex-col sm:flex-row items-center gap-6"
                style={{
                  boxShadow: "0 10px 30px -10px rgba(0,0,0,0.3)",
                }}
              >
                {/* Icon Container */}
                <div
                  className="w-20 h-20 sm:w-24 sm:h-24 flex items-center justify-center text-5xl sm:text-6xl rounded-2xl bg-white/10 dark:bg-white/5 border border-white/10 shadow-inner shrink-0 group-hover:scale-110 transition-transform duration-300"
                  style={{ color: cert.color }}
                >
                  {cert.icon}
                </div>

                {/* Content */}
                <div className="space-y-2 text-center sm:text-left flex-1">
                  <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-semibold">
                    <CheckCircle className="w-3.5 h-3.5" />
                    Verified Credential
                  </div>

                  <h3 className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white group-hover:text-blue-400 transition-colors flex items-center justify-center sm:justify-start gap-2">
                    <span>{cert.title}</span>
                    <ExternalLink className="w-4 h-4 shrink-0 opacity-60 group-hover:opacity-100 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
                  </h3>

                  <div className="flex items-center justify-center sm:justify-start gap-3 text-xs sm:text-sm text-gray-600 dark:text-gray-400">
                    <span>{cert.issuer}</span>
                    <span>•</span>
                    <span className="font-semibold text-blue-400">{cert.year}</span>
                  </div>
                </div>
              </motion.a>
            ))}
          </div>
        </div>
      </motion.div>
    </section>
  );
};

export default Certifications;
