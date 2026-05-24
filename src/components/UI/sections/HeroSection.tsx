"use client";

import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";

export const HeroSection: React.FC = () => {
  const [text, setText] = useState("");
  const [isGlitching, setIsGlitching] = useState(false);
  const fullName = "sanket_kumar_sharma";
  const tagline = "building intelligence into everything.";

  useEffect(() => {
    let currentText = "";
    let isDeleting = false;
    let sequenceStep = 0; // 0: typing name, 1: pausing, 2: deleting, 3: typing tagline
    let index = 0;

    const type = () => {
      if (sequenceStep === 0) {
        // Typing name
        currentText = fullName.substring(0, index + 1);
        setText(currentText);
        index++;
        if (index === fullName.length) {
          sequenceStep = 1;
          setTimeout(type, 1500); // Pause before delete
        } else {
          setTimeout(type, 100 + Math.random() * 80);
        }
      } else if (sequenceStep === 1) {
        sequenceStep = 2;
        type();
      } else if (sequenceStep === 2) {
        // Deleting name
        currentText = fullName.substring(0, index - 1);
        setText(currentText);
        index--;
        if (index === 0) {
          sequenceStep = 3;
          setTimeout(type, 500);
        } else {
          setTimeout(type, 40);
        }
      } else if (sequenceStep === 3) {
        // Typing tagline with a glitch effect
        currentText = tagline.substring(0, index + 1);
        setText(currentText);
        index++;
        if (index === tagline.length) {
          // Finished typing, trigger occasional brief glitches
          setInterval(() => {
            setIsGlitching(true);
            setTimeout(() => setIsGlitching(false), 200);
          }, 4000);
        } else {
          setTimeout(type, 60 + Math.random() * 50);
        }
      }
    };

    setTimeout(type, 800); // Start after loading screen fades
  }, []);

  return (
    <section
      id="section-0"
      className="min-h-screen w-full flex flex-col justify-between items-center px-6 py-20 relative select-none font-mono"
    >
      <div />

      <div className="flex flex-col items-center justify-center text-center max-w-3xl z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-[#00ff88] text-[10px] tracking-[0.3em] uppercase mb-4"
        >
          [ system initialized ]
        </motion.div>

        <h1
          className={`text-2xl md:text-5xl font-light text-white tracking-tight relative min-h-[3rem] sm:min-h-[4rem] ${
            isGlitching ? "animate-pulse text-[#00ff88]" : ""
          }`}
        >
          {text}
          <span className="inline-block w-2.5 h-6 md:h-10 ml-1 bg-[#00ff88] animate-ping" />
        </h1>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.6 }}
        transition={{ delay: 2, duration: 1 }}
        className="flex flex-col items-center gap-2 text-zinc-500 hover:text-white transition-colors cursor-pointer z-10"
        onClick={() => {
          const nextSection = document.getElementById("section-1");
          nextSection?.scrollIntoView({ behavior: "smooth" });
        }}
      >
        <span className="text-[10px] tracking-[0.2em] uppercase">scroll to enter the void</span>
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ repeat: Infinity, duration: 1.5, ease: "easeInOut" }}
          className="w-1.5 h-3 border border-zinc-500 rounded-full flex justify-center items-start p-0.5"
        >
          <div className="w-0.5 h-1 bg-[#00ff88] rounded-full" />
        </motion.div>
      </motion.div>
    </section>
  );
};
