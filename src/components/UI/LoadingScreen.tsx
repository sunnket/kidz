"use client";

import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export const LoadingScreen: React.FC<{ onLoadComplete: () => void }> = ({ onLoadComplete }) => {
  const [progress, setProgress] = useState(0);
  const [logs, setLogs] = useState<string[]>([]);

  const startupSequence = [
    "initializing core framework...",
    "establishing connection to void...",
    "compiling particle shaders...",
    "generating skills constellation...",
    "assembling 3d physical matrices...",
    "launching active node listeners...",
    "void connection stable. entry ready."
  ];

  useEffect(() => {
    let logIndex = 0;
    const interval = setInterval(() => {
      setProgress((prev) => {
        const next = prev + Math.floor(Math.random() * 12) + 4;
        if (next >= 100) {
          clearInterval(interval);
          setTimeout(() => onLoadComplete(), 800);
          return 100;
        }
        return next;
      });
    }, 150);

    return () => clearInterval(interval);
  }, [onLoadComplete]);

  useEffect(() => {
    // Add logs dynamically as progress increases
    const logTriggerPoints = [10, 25, 45, 60, 75, 90, 100];
    const triggerIndex = logTriggerPoints.findIndex(pt => progress >= pt && progress < pt + 15);
    
    if (triggerIndex !== -1 && !logs.includes(startupSequence[triggerIndex])) {
      setLogs((prev) => [...prev, startupSequence[triggerIndex]]);
    }
  }, [progress]);

  return (
    <div className="fixed inset-0 z-50 bg-[#0a0a0a] flex flex-col justify-between p-8 font-mono text-[#00ff88]/80 select-none">
      <div className="flex flex-col gap-2 max-w-xl text-xs sm:text-sm">
        <p className="text-sm font-bold text-white mb-4">// SANKET_KUMAR_SHARMA_PORTFOLIO_OS [v1.0.0]</p>
        <AnimatePresence>
          {logs.map((log, index) => (
            <motion.p
              key={index}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.3 }}
              className="text-[#00ff88]"
            >
              &gt; {log}
            </motion.p>
          ))}
        </AnimatePresence>
      </div>

      <div className="flex flex-col gap-4 w-full max-w-md mx-auto mb-16 px-4">
        <div className="flex justify-between items-center text-xs">
          <span>INITIALIZING SYSTEM...</span>
          <span className="text-white font-bold">{progress}%</span>
        </div>
        <div className="w-full bg-[#1c1c1c] h-1 rounded overflow-hidden">
          <motion.div
            className="bg-[#00ff88] h-full"
            initial={{ width: "0%" }}
            animate={{ width: `${progress}%` }}
            transition={{ duration: 0.1 }}
          />
        </div>
      </div>
      <div className="text-center text-[10px] text-zinc-600">
        PRESS [ESC] TO EXIT OR TOGGLE COMMAND PALETTE WITH [CTRL+K]
      </div>
    </div>
  );
};
