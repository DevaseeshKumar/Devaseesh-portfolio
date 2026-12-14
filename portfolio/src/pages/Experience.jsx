import { motion } from "framer-motion";
import CardSpaceBackground from "../components/CardSpaceBackground";

export default function Experience() {
  return (
    <section id="experience" className="relative min-h-screen px-6 sm:px-10 md:px-20 py-16 md:py-24 flex items-center justify-center">
      <motion.div
        className="relative z-10 w-full max-w-6xl rounded-3xl shadow-2xl border border-white/20 p-8 sm:p-12 md:p-16 overflow-hidden bg-black/30 backdrop-blur-lg"
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.6 }}
      >
        <CardSpaceBackground />
        <div className="relative z-10">
          <h2 className="text-3xl sm:text-5xl font-extrabold text-center text-gray-900 dark:text-white">My <span className="text-indigo-400">Experience</span></h2>
          <div className="w-24 h-1 bg-gradient-to-r from-blue-400 to-purple-500 mx-auto mt-4 mb-10 rounded-full" />
          <div className="rounded-2xl border border-white/20 bg-white/10 dark:bg-black/20 p-6 sm:p-10 shadow-xl">
            <div className="flex flex-col sm:flex-row sm:justify-between gap-3 mb-5">
              <div>
                <h3 className="text-xl sm:text-2xl font-bold text-blue-500 dark:text-blue-400">Associate Developer Intern</h3>
                <p className="mt-1 font-semibold text-gray-900 dark:text-white">WebileApps (KFintech)</p>
              </div>
              <p className="text-sm font-semibold text-gray-600 dark:text-gray-300">February – July 2026</p>
            </div>
            <ul className="list-disc pl-5 space-y-3 text-gray-700 dark:text-gray-300">
              <li>Contributed to accessibility testing and automation solutions to support software quality.</li>
              <li>Implemented audit logging and log tracing.</li>
              <li>Developed backend features using TypeScript and PostgreSQL.</li>
            </ul>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
