"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { usePortfolio } from "@/context/PortfolioContext";

export const IdleBot: React.FC = () => {
  const { isIdle, setCommandPaletteOpen } = usePortfolio();
  const [hovered, setHovered] = useState(false);

  const handleClick = () => {
    setCommandPaletteOpen(true);
  };

  return (
    <AnimatePresence>
      {isIdle && (
        <motion.div
          initial={{ y: 100, x: 0, opacity: 0 }}
          animate={{ y: 0, x: 0, opacity: 1 }}
          exit={{ y: 100, x: 0, opacity: 0 }}
          transition={{ type: "spring", stiffness: 100, damping: 15 }}
          onMouseEnter={() => setHovered(true)}
          onMouseLeave={() => setHovered(false)}
          onClick={handleClick}
          className="fixed bottom-6 right-6 z-40 bg-[#0f0f0f] border border-[#00ff88]/30 rounded-lg p-3 shadow-[0_0_20px_rgba(0,255,136,0.1)] flex items-center gap-3 cursor-pointer select-none font-mono text-[10px] text-[#00ff88]"
        >
          {/* Animated ASCII/Text Bot */}
          <div className="flex flex-col items-center">
            <span className="animate-bounce">🤖</span>
            <span className="text-[8px] text-zinc-500">
              {hovered ? "\[o_o]/" : "[o_o]"}
            </span>
          </div>

          <div className="flex flex-col text-left">
            <span className="font-bold text-white uppercase">// void_bot</span>
            <span>{hovered ? "launch command bar?" : "need assistance? click me."}</span>
          </div>

          {/* Close indicator or hint */}
          <div className="text-[8px] bg-[#00ff88]/20 px-1 py-0.5 rounded text-white font-bold ml-2">
            CTRL+K
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
