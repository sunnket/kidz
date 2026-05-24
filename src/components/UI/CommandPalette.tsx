"use client";

import React, { useEffect, useState, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { usePortfolio } from "@/context/PortfolioContext";

export const CommandPalette: React.FC = () => {
  const {
    commandPaletteOpen,
    setCommandPaletteOpen,
    setActiveSection,
    soundOn,
    setSoundOn,
    is3D,
    setIs3D,
  } = usePortfolio();

  const [search, setSearch] = useState("");
  const [selectedIndex, setSelectedIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement | null>(null);

  const commands = [
    { name: "goto: landing/hero", action: () => { setActiveSection(0); scrollToSection(0); } },
    { name: "goto: about_the_core", action: () => { setActiveSection(1); scrollToSection(1); } },
    { name: "goto: arsenal_skills", action: () => { setActiveSection(2); scrollToSection(2); } },
    { name: "goto: creations_projects", action: () => { setActiveSection(3); scrollToSection(3); } },
    { name: "goto: path_experience", action: () => { setActiveSection(4); scrollToSection(4); } },
    { name: "goto: signal_out_contact", action: () => { setActiveSection(5); scrollToSection(5); } },
    { name: soundOn ? "audio: mute_ambient_hum" : "audio: play_ambient_hum", action: () => setSoundOn(!soundOn) },
    { name: is3D ? "graphics: enable_2d_fallback" : "graphics: enable_immersive_3d", action: () => setIs3D(!is3D) },
    { name: "close_command_palette", action: () => setCommandPaletteOpen(false) },
  ];

  const filteredCommands = commands.filter((cmd) =>
    cmd.name.toLowerCase().includes(search.toLowerCase())
  );

  const scrollToSection = (index: number) => {
    const el = document.getElementById(`section-${index}`);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setCommandPaletteOpen(!commandPaletteOpen);
      } else if (e.key === "Escape") {
        setCommandPaletteOpen(false);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [commandPaletteOpen, setCommandPaletteOpen]);

  useEffect(() => {
    if (commandPaletteOpen) {
      setTimeout(() => inputRef.current?.focus(), 100);
      setSelectedIndex(0);
      setSearch("");
    }
  }, [commandPaletteOpen]);

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setSelectedIndex((prev) => (prev + 1) % filteredCommands.length);
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setSelectedIndex((prev) => (prev - 1 + filteredCommands.length) % filteredCommands.length);
    } else if (e.key === "Enter") {
      e.preventDefault();
      if (filteredCommands[selectedIndex]) {
        filteredCommands[selectedIndex].action();
        setCommandPaletteOpen(false);
      }
    }
  };

  return (
    <AnimatePresence>
      {commandPaletteOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <motion.div
            className="fixed inset-0 bg-black/70 backdrop-blur-md"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setCommandPaletteOpen(false)}
          />
          <motion.div
            className="bg-[#0f0f0f] border border-[#00ff88]/20 rounded-lg w-full max-w-lg overflow-hidden relative shadow-[0_0_50px_rgba(0,255,136,0.1)] z-10"
            initial={{ scale: 0.95, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.95, opacity: 0 }}
            transition={{ type: "spring", duration: 0.4 }}
          >
            <div className="border-b border-[#00ff88]/10 p-4">
              <input
                ref={inputRef}
                type="text"
                placeholder="type a command or jump to section..."
                value={search}
                onChange={(e) => {
                  setSearch(e.target.value);
                  setSelectedIndex(0);
                }}
                onKeyDown={handleKeyDown}
                className="w-full bg-transparent border-0 outline-none text-[#00ff88] placeholder-zinc-600 font-mono text-sm"
              />
            </div>
            <div className="max-h-64 overflow-y-auto p-2">
              {filteredCommands.length > 0 ? (
                filteredCommands.map((cmd, idx) => (
                  <div
                    key={cmd.name}
                    className={`p-3 rounded font-mono text-xs cursor-pointer flex justify-between items-center ${
                      idx === selectedIndex
                        ? "bg-[#00ff88]/10 text-[#00ff88]"
                        : "text-zinc-400 hover:bg-zinc-900"
                    }`}
                    onMouseEnter={() => setSelectedIndex(idx)}
                    onClick={() => {
                      cmd.action();
                      setCommandPaletteOpen(false);
                    }}
                  >
                    <span>&gt; {cmd.name}</span>
                    {idx === selectedIndex && (
                      <span className="text-[10px] bg-[#00ff88]/20 px-1.5 py-0.5 rounded text-[#00ff88]">
                        ENTER
                      </span>
                    )}
                  </div>
                ))
              ) : (
                <div className="p-4 text-center text-zinc-600 font-mono text-xs">
                  no commands found.
                </div>
              )}
            </div>
            <div className="border-t border-[#00ff88]/10 p-3 bg-black/40 flex justify-between items-center text-[10px] text-zinc-500 font-mono">
              <span>USE [↑↓] TO NAVIGATE, [ENTER] TO SELECT</span>
              <span>[ESC] TO CLOSE</span>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
