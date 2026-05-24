"use client";

import React from "react";
import { motion } from "framer-motion";

export const AboutSection: React.FC = () => {
  const sentences = [
    "cs student at galgotias university.",
    "ai/ml developer & full stack engineer.",
    "builder of products that matter."
  ];

  const stats = [
    { value: "3+", label: "products built" },
    { value: "ai/ml", label: "focus area" },
    { value: "git/oss", label: "contributor" }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.3
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 15 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: "easeOut" as const }
    }
  };

  return (
    <section
      id="section-1"
      className="min-h-screen w-full flex flex-col justify-center items-center px-6 md:px-20 py-24 relative font-mono text-white select-none z-10"
    >
      <div className="w-full max-w-5xl grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
        {/* Left Side: Staggered text description */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="flex flex-col gap-6 text-left"
        >
          <div className="text-[#00ff88]/60 text-[10px] tracking-[0.3em] uppercase">
            // the core
          </div>
          
          <div className="flex flex-col gap-4 text-lg md:text-2xl font-light leading-relaxed">
            {sentences.map((sentence, idx) => (
              <motion.p key={idx} variants={itemVariants} className="text-zinc-200">
                {sentence}
              </motion.p>
            ))}
          </div>

          <motion.p variants={itemVariants} className="text-xs text-zinc-500 leading-relaxed max-w-md">
            navigating the boundary between human interaction and machine intelligence. crafting highly interactive web platforms powered by artificial intelligence.
          </motion.p>
        </motion.div>

        {/* Right Side: Floating / orbiting stats */}
        <div className="flex flex-col md:items-end justify-center gap-6">
          {stats.map((stat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.2, duration: 0.5 }}
              whileHover={{ scale: 1.05, x: -5 }}
              className="p-4 border border-zinc-800/60 bg-black/40 rounded-lg backdrop-blur-md w-full max-w-xs text-left cursor-pointer flex justify-between items-center group hover:border-[#00ff88]/30 transition-all duration-300 shadow-[0_4px_24px_rgba(0,0,0,0.4)]"
            >
              <div>
                <div className="text-[10px] text-zinc-500 tracking-[0.1em] uppercase mb-1">
                  {stat.label}
                </div>
                <div className="text-xl font-bold text-white group-hover:text-[#00ff88] transition-colors">
                  {stat.value}
                </div>
              </div>
              <div className="w-1.5 h-1.5 rounded-full bg-zinc-700 group-hover:bg-[#00ff88] group-hover:scale-125 transition-all duration-300" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
