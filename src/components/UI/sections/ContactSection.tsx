"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Mail, Send } from "lucide-react";

const GithubIcon = () => (
  <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
    <path d="M9 18c-4.51 2-5-2-7-2" />
  </svg>
);

const LinkedinIcon = () => (
  <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
    <rect width="4" height="12" x="2" y="9" />
    <circle cx="4" cy="4" r="2" />
  </svg>
);

const TwitterIcon = () => (
  <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z" />
  </svg>
);

export const ContactSection: React.FC = () => {
  const [formState, setFormState] = useState({ name: "", email: "", message: "" });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formState.name || !formState.email || !formState.message) return;

    setIsSubmitting(true);
    setErrorMsg(null);

    const serviceId = process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID;
    const templateId = process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID;
    const publicKey = process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY;

    if (!serviceId || !templateId || !publicKey) {
      setErrorMsg("Email service configuration keys are missing.");
      setIsSubmitting(false);
      return;
    }

    try {
      const res = await fetch("https://api.emailjs.com/api/v1.0/email/send", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          service_id: serviceId,
          template_id: templateId,
          user_id: publicKey,
          template_params: {
            name: formState.name,
            email: formState.email,
            message: formState.message,
            title: "AI/ML & Full Stack Portfolio Inquiry",
          },
        }),
      });

      if (res.ok) {
        setIsSubmitted(true);
        // Reset form state after airplane animation completes
        setTimeout(() => {
          setIsSubmitted(false);
          setFormState({ name: "", email: "", message: "" });
        }, 4000);
      } else {
        const errorText = await res.text();
        setErrorMsg(errorText || "Failed to transmit signal. Please try again.");
      }
    } catch (err) {
      setErrorMsg("Network error. Unable to establish connection.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const socials = [
    { icon: <GithubIcon />, link: "https://github.com/sanketx", name: "github" },
    { icon: <LinkedinIcon />, link: "https://linkedin.com", name: "linkedin" },
    { icon: <TwitterIcon />, link: "https://twitter.com", name: "twitter" },
    { icon: <Mail className="w-4 h-4" />, link: "mailto:sanket@example.com", name: "email" },
  ];

  return (
    <section
      id="section-5"
      className="min-h-screen w-full flex flex-col justify-center items-center px-6 md:px-20 py-24 relative font-mono text-white select-none z-10"
    >
      <div className="w-full max-w-xl flex flex-col gap-10 items-center">
        <div className="flex flex-col gap-4 text-center">
          <div className="text-[#00ff88]/60 text-[10px] tracking-[0.3em] uppercase">
            // signal out
          </div>
          <h2 className="text-xl md:text-3xl font-light">establish connection</h2>
        </div>

        {/* Contact Form Container */}
        <div className="w-full p-6 md:p-8 border border-zinc-800 bg-black/45 backdrop-blur-md rounded-lg relative overflow-hidden h-[420px] flex flex-col justify-center items-center shadow-[0_4px_24px_rgba(0,0,0,0.5)]">
          <AnimatePresence mode="wait">
            {!isSubmitted ? (
              <motion.form
                key="contact-form"
                onSubmit={handleSubmit}
                initial={{ opacity: 1 }}
                exit={{ opacity: 0, scale: 0.8, y: -20 }}
                transition={{ duration: 0.5 }}
                className="w-full flex flex-col gap-4 text-left"
              >
                <div className="flex flex-col gap-1">
                  <label htmlFor="name" className="text-[10px] text-zinc-500 uppercase">name</label>
                  <input
                    id="name"
                    type="text"
                    required
                    value={formState.name}
                    onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                    className="w-full bg-black/40 border border-zinc-850 hover:border-zinc-700 focus:border-[#00ff88] outline-none rounded p-2 text-xs text-white transition-colors"
                  />
                </div>

                <div className="flex flex-col gap-1">
                  <label htmlFor="email" className="text-[10px] text-zinc-500 uppercase">email</label>
                  <input
                    id="email"
                    type="email"
                    required
                    value={formState.email}
                    onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                    className="w-full bg-black/40 border border-zinc-850 hover:border-zinc-700 focus:border-[#00ff88] outline-none rounded p-2 text-xs text-white transition-colors"
                  />
                </div>

                <div className="flex flex-col gap-1">
                  <label htmlFor="message" className="text-[10px] text-zinc-500 uppercase">message</label>
                  <textarea
                    id="message"
                    required
                    rows={4}
                    value={formState.message}
                    onChange={(e) => setFormState({ ...formState, message: e.target.value })}
                    className="w-full bg-black/40 border border-zinc-850 hover:border-zinc-700 focus:border-[#00ff88] outline-none rounded p-2 text-xs text-white resize-none transition-colors"
                  />
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full mt-2 bg-[#00ff88]/10 hover:bg-[#00ff88]/20 border border-[#00ff88]/40 hover:border-[#00ff88] text-[#00ff88] font-bold rounded py-2 text-xs flex items-center justify-center gap-2 cursor-pointer transition-colors"
                >
                  {isSubmitting ? (
                    <span>transmitting signal...</span>
                  ) : (
                    <>
                      <span>transmit signal</span>
                      <Send className="w-3.5 h-3.5" />
                    </>
                  )}
                </button>
                {errorMsg && (
                  <p className="text-[10px] text-red-500 mt-2 uppercase text-center tracking-wide">
                    {errorMsg}
                  </p>
                )}
              </motion.form>
            ) : (
              <motion.div
                key="paper-airplane"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="flex flex-col justify-center items-center h-full text-center"
              >
                {/* 3D-like folding/flying paper airplane animation */}
                <motion.div
                  initial={{ rotate: 0, scale: 1, y: 0, x: 0 }}
                  animate={{
                    scale: [1, 1.2, 0.8, 0],
                    y: [0, -20, -100, -350],
                    x: [0, 20, 100, 250],
                    rotate: [0, 15, 30, 45],
                  }}
                  transition={{ duration: 3, ease: "easeInOut" }}
                  className="mb-6 filter drop-shadow-[0_0_15px_rgba(0,255,136,0.6)]"
                >
                  <svg
                    width="100"
                    height="100"
                    viewBox="0 0 100 100"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    {/* Origami left wing fold */}
                    <motion.path
                      d="M50 80 L20 40 L50 20 Z"
                      fill="#00ff88"
                      opacity="0.3"
                      animate={{ rotateY: [0, -180, -180] }}
                      transition={{ duration: 1.2, repeat: 0 }}
                      style={{ transformOrigin: "50px 50px" }}
                    />
                    {/* Origami right wing fold */}
                    <motion.path
                      d="M50 80 L80 40 L50 20 Z"
                      fill="#00ff88"
                      opacity="0.5"
                      animate={{ rotateY: [0, 180, 180] }}
                      transition={{ duration: 1.2, repeat: 0 }}
                      style={{ transformOrigin: "50px 50px" }}
                    />
                    {/* Core body */}
                    <path d="M50 80 L50 20 L40 50 Z" fill="#00ff88" opacity="0.8" />
                    <path d="M50 80 L50 20 L60 50 Z" fill="#00ff88" />
                  </svg>
                </motion.div>
                
                <motion.p
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.5, duration: 0.5 }}
                  className="text-xs text-[#00ff88]"
                >
                  signal transmitted into the void!
                </motion.p>
                <motion.p
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 0.5 }}
                  transition={{ delay: 1, duration: 0.5 }}
                  className="text-[10px] text-zinc-500 mt-2"
                >
                  checking response loops...
                </motion.p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Orbiting / Glowing Social Links */}
        <div className="flex items-center gap-6 justify-center mt-4">
          {socials.map((soc, idx) => (
            <motion.a
              key={soc.name}
              href={soc.link}
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.2, y: -4, borderColor: "#00ff88" }}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1, duration: 0.4 }}
              className="p-3 border border-zinc-800 rounded-full hover:shadow-[0_0_15px_rgba(0,255,136,0.2)] text-zinc-400 hover:text-[#00ff88] bg-black/20 transition-all duration-300 cursor-pointer"
            >
              {soc.icon}
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
};
