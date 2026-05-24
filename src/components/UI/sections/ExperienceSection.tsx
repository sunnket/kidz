"use client";

import React from "react";
import { motion } from "framer-motion";
import confetti from "canvas-confetti";

type Milestone = {
  role: string;
  company: string;
  period: string;
  desc: string;
};

export const ExperienceSection: React.FC = () => {
  const milestones: Milestone[] = [
    {
      role: "research intern",
      company: "saptrishi",
      period: "2024",
      desc: "engineered deep learning pipelines for image classification. optimized computer vision architectures to process satellite imagery feeds, resulting in a 15% latency reduction."
    },
    {
      role: "product developer",
      company: "saivy technology",
      period: "2023 - 2024",
      desc: "developed interactive client-facing dashboards. led full-stack integrations using Node.js, FastAPI, and Next.js. built a custom real-time messaging pipeline using WebSockets."
    },
    {
      role: "cs @ galgotias university",
      company: "b.tech in computer science",
      period: "2021 - 2025 (ongoing)",
      desc: "specializing in Artificial Intelligence and Machine Learning. core studies include Algorithms, Database Management, and Neural Network Architectures."
    }
  ];

  const triggerExplosion = (index: number) => {
    // Confetti explosion themed to project accents
    const colors = index === 2 ? ["#7c3aed", "#e0e0e0"] : ["#00ff88", "#e0e0e0"];
    
    confetti({
      particleCount: 50,
      spread: 60,
      origin: { y: 0.75 },
      colors: colors,
      disableForReducedMotion: true
    });
  };

  return (
    <section
      id="section-4"
      className="min-h-screen w-full flex flex-col justify-center items-center px-6 md:px-20 py-24 relative font-mono text-white select-none z-10"
    >
      <div className="w-full max-w-3xl flex flex-col gap-16 relative">
        <div className="flex flex-col gap-4 text-left">
          <div className="text-[#00ff88]/60 text-[10px] tracking-[0.3em] uppercase">
            // the path
          </div>
          <h2 className="text-xl md:text-3xl font-light">milestone checkpoints</h2>
          <p className="text-xs text-zinc-500 max-w-lg leading-relaxed">
            scrolling down triggers checkpoint activations and particle bursts.
          </p>
        </div>

        {/* Timeline Path */}
        <div className="relative pl-6 md:pl-10 border-l border-zinc-800/80 flex flex-col gap-12 py-4">
          {milestones.map((milestone, idx) => {
            const isOngoing = idx === 2;
            return (
              <motion.div
                key={milestone.company}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-150px" }}
                onViewportEnter={() => triggerExplosion(idx)}
                transition={{ duration: 0.6 }}
                className="relative text-left group"
              >
                {/* Timeline Pulsing Node */}
                <div
                  className={`absolute -left-[31px] md:-left-[47px] top-1.5 w-4 h-4 rounded-full border border-black flex justify-center items-center ${
                    isOngoing
                      ? "bg-[#7c3aed] shadow-[0_0_12px_#7c3aed] animate-pulse"
                      : "bg-[#00ff88] shadow-[0_0_12px_#00ff88]"
                  }`}
                >
                  <div className="w-1.5 h-1.5 rounded-full bg-white" />
                </div>

                <div className="flex flex-col gap-2">
                  <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                    <span className="text-sm font-bold text-white uppercase group-hover:text-[#00ff88] transition-colors duration-300">
                      {milestone.role}
                    </span>
                    <span className="text-[10px] text-zinc-500">@</span>
                    <span className="text-xs text-zinc-300 font-bold">{milestone.company}</span>
                    <span className="text-[9px] bg-zinc-900 border border-zinc-800 text-zinc-500 px-1.5 py-0.5 rounded ml-auto">
                      {milestone.period}
                    </span>
                  </div>
                  <p className="text-xs text-zinc-400 font-sans leading-relaxed max-w-xl">
                    {milestone.desc}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
