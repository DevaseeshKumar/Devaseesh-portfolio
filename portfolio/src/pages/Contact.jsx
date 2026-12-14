import React, { useState } from "react";
import { motion } from "framer-motion";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { MdEmail, MdContentCopy } from "react-icons/md";
import { FaGithub, FaLinkedin, FaPaperPlane } from "react-icons/fa";
import { SiCredly } from "react-icons/si";

import CardSpaceBackground from "../components/CardSpaceBackground";

const socials = [
  {
    name: "GitHub",
    icon: <FaGithub />,
    link: "https://github.com/DevaseeshKumar",
    color: "#a78bfa",
  },
  {
    name: "LinkedIn",
    icon: <FaLinkedin />,
    link: "https://www.linkedin.com/in/sonti-devaseesh-kumar/",
    color: "#60a5fa",
  },
  {
    name: "Email",
    icon: <MdEmail />,
    link: "mailto:devaseesh.sonti2005@gmail.com",
    color: "#f87171",
  },
  {
    name: "Credly",
    icon: <SiCredly />,
    link: "https://www.credly.com/users/sonti-devaseesh-kumar",
    color: "#38bdf8",
  },
];

const Contact = () => {
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });
  const [copied, setCopied] = useState(false);

  const handleChange = (e) =>
    setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleCopyEmail = () => {
    navigator.clipboard.writeText("devaseesh.sonti2005@gmail.com");
    setCopied(true);
    toast.success("Email copied to clipboard!", {
      position: "bottom-right",
      style: { background: "#0f172a", color: "#60a5fa", borderRadius: "12px" },
    });
    setTimeout(() => setCopied(false), 3000);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const form = e.target;
    const data = new FormData(form);

    fetch("https://formsubmit.co/devaseesh.sonti2005@gmail.com", {
      method: "POST",
      body: data,
    })
      .then((res) => {
        if (res.ok) {
          toast.success("Message sent successfully! I'll get back to you soon.", {
            position: "bottom-right",
            style: { background: "#0f172a", color: "#4ade80", borderRadius: "12px" },
          });
          setFormData({ name: "", email: "", message: "" });
        } else {
          toast.error("Failed to send message. Please try again.");
        }
      })
      .catch(() => {
        toast.error("Network error. Please check your internet connection.");
      });
  };

  return (
    <section id="contact" className="relative min-h-screen px-4 sm:px-10 md:px-20 py-16 md:py-24 flex justify-center items-center bg-transparent">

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
              Get In <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-indigo-400 to-purple-400">Touch</span>
            </h2>
            <p className="text-gray-600 dark:text-gray-400 text-sm sm:text-base max-w-xl mx-auto">
              Have a project, opportunity, or question? Send me a message or connect through social links.
            </p>
            <div className="w-24 h-1.5 bg-gradient-to-r from-blue-400 to-purple-500 mx-auto rounded-full" />
          </div>

          <div className="grid md:grid-cols-12 gap-8">
            {/* Social & Email Copy Card */}
            <div className="md:col-span-5 flex flex-col gap-6 p-6 sm:p-8 bg-white/10 dark:bg-slate-900/50 backdrop-blur-xl rounded-2xl border border-white/15 dark:border-white/10 shadow-xl">
              <h3 className="text-xl font-bold text-gray-900 dark:text-white">Contact Info</h3>

              {/* Quick Copy Box */}
              <div className="p-4 rounded-xl bg-white/10 dark:bg-white/5 border border-white/10 space-y-2">
                <span className="text-xs text-gray-400 font-medium">Direct Email</span>
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs sm:text-sm font-semibold text-blue-400 truncate">
                    devaseesh.sonti2005@gmail.com
                  </span>
                  <button
                    onClick={handleCopyEmail}
                    className="p-2 rounded-lg bg-blue-500/20 hover:bg-blue-500/30 text-blue-400 transition-colors shrink-0"
                    title="Copy Email"
                  >
                    <MdContentCopy className="text-base" />
                  </button>
                </div>
              </div>

              {/* Social links */}
              <div className="space-y-3 pt-2">
                <span className="text-xs text-gray-400 font-medium">Connect Online</span>
                <div className="grid grid-cols-2 gap-3">
                  {socials.map((social, index) => (
                    <motion.a
                      key={index}
                      href={social.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      whileHover={{ scale: 1.05, y: -2 }}
                      whileTap={{ scale: 0.95 }}
                      className="p-3.5 rounded-xl bg-white/10 dark:bg-white/5 border border-white/10 flex items-center gap-3 text-sm font-semibold text-gray-800 dark:text-white hover:border-blue-400/40 transition-all"
                    >
                      <span className="text-xl" style={{ color: social.color }}>
                        {social.icon}
                      </span>
                      <span>{social.name}</span>
                    </motion.a>
                  ))}
                </div>
              </div>
            </div>

            {/* Contact Form */}
            <form
              onSubmit={handleSubmit}
              className="md:col-span-7 space-y-5 p-6 sm:p-8 bg-white/10 dark:bg-slate-900/50 backdrop-blur-xl rounded-2xl border border-white/15 dark:border-white/10 shadow-xl"
            >
              <input type="hidden" name="_captcha" value="false" />
              <input type="hidden" name="_template" value="table" />

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label className="block text-xs font-semibold text-gray-700 dark:text-gray-300 mb-1.5">Your Name</label>
                  <input
                    type="text"
                    name="name"
                    required
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Devaseesh Kumar"
                    className="w-full px-4 py-3 rounded-xl bg-white/20 dark:bg-slate-800/60 border border-gray-300 dark:border-slate-700 focus:border-blue-500 text-gray-900 dark:text-white text-sm outline-none transition shadow-inner"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-gray-700 dark:text-gray-300 mb-1.5">Your Email</label>
                  <input
                    type="email"
                    name="email"
                    required
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="you@example.com"
                    className="w-full px-4 py-3 rounded-xl bg-white/20 dark:bg-slate-800/60 border border-gray-300 dark:border-slate-700 focus:border-blue-500 text-gray-900 dark:text-white text-sm outline-none transition shadow-inner"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-gray-700 dark:text-gray-300 mb-1.5">Message</label>
                <textarea
                  name="message"
                  required
                  rows={5}
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Hi Devaseesh, I'd like to talk about..."
                  className="w-full px-4 py-3 rounded-xl bg-white/20 dark:bg-slate-800/60 border border-gray-300 dark:border-slate-700 focus:border-blue-500 text-gray-900 dark:text-white text-sm outline-none transition shadow-inner resize-none"
                />
              </div>

              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                type="submit"
                className="w-full py-3.5 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white font-bold text-sm shadow-xl flex items-center justify-center gap-2 transition-all"
              >
                <FaPaperPlane className="text-sm" /> Send Message
              </motion.button>
            </form>
          </div>
        </div>
      </motion.div>

      <ToastContainer />
    </section>
  );
};

export default Contact;
