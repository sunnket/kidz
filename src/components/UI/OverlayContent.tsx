"use client";

import React, { useEffect, useRef } from "react";
import { usePortfolio } from "@/context/PortfolioContext";
import { HeroSection } from "./sections/HeroSection";
import { AboutSection } from "./sections/AboutSection";
import { SkillsSection } from "./sections/SkillsSection";
import { ProjectsSection } from "./sections/ProjectsSection";
import { ExperienceSection } from "./sections/ExperienceSection";
import { ContactSection } from "./sections/ContactSection";

export const OverlayContent: React.FC = () => {
  const { setScrollProgress, setActiveSection } = usePortfolio();
  const containerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const handleScroll = () => {
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      if (docHeight <= 0) return;

      const currentScroll = window.scrollY;
      const progress = Math.max(0, Math.min(1, currentScroll / docHeight));
      setScrollProgress(progress);

      // Identify active section based on midpoint of screen
      const sectionsCount = 6; // 0 to 5
      const currentSectionIndex = Math.max(
        0,
        Math.min(
          sectionsCount - 1,
          Math.floor((currentScroll + window.innerHeight / 2) / window.innerHeight)
        )
      );
      setActiveSection(currentSectionIndex);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    // Initial call
    handleScroll();

    return () => window.removeEventListener("scroll", handleScroll);
  }, [setScrollProgress, setActiveSection]);

  return (
    <div ref={containerRef} className="relative z-10 w-full flex flex-col pointer-events-none">
      {/* Make children pointer-events-auto so buttons/inputs can be clicked */}
      <div className="pointer-events-auto w-full">
        <HeroSection />
        <AboutSection />
        <SkillsSection />
        <ProjectsSection />
        <ExperienceSection />
        <ContactSection />
      </div>
    </div>
  );
};
