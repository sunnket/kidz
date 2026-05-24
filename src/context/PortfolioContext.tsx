"use client";

import React, { createContext, useContext, useState, useEffect } from "react";

type PortfolioContextType = {
  activeSection: number;
  setActiveSection: (index: number) => void;
  scrollProgress: number;
  setScrollProgress: (progress: number) => void;
  is3D: boolean;
  setIs3D: (val: boolean) => void;
  soundOn: boolean;
  setSoundOn: (val: boolean) => void;
  commandPaletteOpen: boolean;
  setCommandPaletteOpen: (val: boolean) => void;
  konamiTriggered: boolean;
  setKonamiTriggered: (val: boolean) => void;
  isIdle: boolean;
  setIsIdle: (val: boolean) => void;
  selectedSkill: string | null;
  setSelectedSkill: (skill: string | null) => void;
};

const PortfolioContext = createContext<PortfolioContextType | undefined>(undefined);

export const PortfolioProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [activeSection, setActiveSection] = useState(0);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [is3D, setIs3D] = useState(true);
  const [soundOn, setSoundOn] = useState(false);
  const [commandPaletteOpen, setCommandPaletteOpen] = useState(false);
  const [konamiTriggered, setKonamiTriggered] = useState(false);
  const [isIdle, setIsIdle] = useState(false);
  const [selectedSkill, setSelectedSkill] = useState<string | null>(null);

  // Idle timer logic
  useEffect(() => {
    let timer: NodeJS.Timeout;
    const resetTimer = () => {
      setIsIdle(false);
      clearTimeout(timer);
      timer = setTimeout(() => {
        setIsIdle(true);
      }, 15000); // 15 seconds idle
    };

    window.addEventListener("mousemove", resetTimer);
    window.addEventListener("keypress", resetTimer);
    window.addEventListener("scroll", resetTimer);
    window.addEventListener("touchstart", resetTimer);

    resetTimer();

    return () => {
      window.removeEventListener("mousemove", resetTimer);
      window.removeEventListener("keypress", resetTimer);
      window.removeEventListener("scroll", resetTimer);
      window.removeEventListener("touchstart", resetTimer);
      clearTimeout(timer);
    };
  }, []);

  return (
    <PortfolioContext.Provider
      value={{
        activeSection,
        setActiveSection,
        scrollProgress,
        setScrollProgress,
        is3D,
        setIs3D,
        soundOn,
        setSoundOn,
        commandPaletteOpen,
        setCommandPaletteOpen,
        konamiTriggered,
        setKonamiTriggered,
        isIdle,
        setIsIdle,
        selectedSkill,
        setSelectedSkill,
      }}
    >
      {children}
    </PortfolioContext.Provider>
  );
};

export const usePortfolio = () => {
  const context = useContext(PortfolioContext);
  if (!context) {
    throw new Error("usePortfolio must be used within a PortfolioProvider");
  }
  return context;
};
