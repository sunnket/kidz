"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { usePortfolio } from "@/context/PortfolioContext";

type Skill = {
  name: string;
  category: "ai" | "frontend" | "backend" | "devops";
  context: string;
};

export const SkillsSection: React.FC = () => {
  const { selectedSkill, setSelectedSkill } = usePortfolio();
  const [activeTab, setActiveTab] = useState<"all" | "ai" | "frontend" | "backend" | "devops">("all");

  const skills: Skill[] = [
    // AI/ML (Green)
    { name: "Python", category: "ai", context: "core language for data pipelines and models" },
    { name: "LangChain", category: "ai", context: "orchestrating LLM chains and agentic workflows" },
    { name: "OpenAI API", category: "ai", context: "semantic embeddings, GPT function calling" },
    { name: "Gemini API", category: "ai", context: "multimodal prompts, structural JSON responses" },

    // Frontend (Cyan)
    { name: "TypeScript", category: "frontend", context: "strongly typed javascript for scalable systems" },
    { name: "JavaScript", category: "frontend", context: "web interaction and core logic" },
    { name: "React", category: "frontend", context: "interactive component state tree architecture" },
    { name: "Next.js", category: "frontend", context: "server component architecture, static exports" },
    { name: "TailwindCSS", category: "frontend", context: "utility CSS design system framework" },
    { name: "Three.js", category: "frontend", context: "immersive web 3D scene rendering via WebGL" },
    { name: "Figma", category: "frontend", context: "UI/UX wireframes, vectors and asset exports" },

    // Backend (Purple)
    { name: "Node.js", category: "backend", context: "asynchronous, event-driven javascript runtime" },
    { name: "FastAPI", category: "backend", context: "highly performant Python REST API endpoints" },
    { name: "Supabase", category: "backend", context: "serverless PostgreSQL, realtime triggers, pgvector" },
    { name: "PostgreSQL", category: "backend", context: "structured relational queries and indexing" },
    { name: "MongoDB", category: "backend", context: "document collection storage, dynamic schemas" },

    // DevOps (Orange)
    { name: "Docker", category: "devops", context: "microservice virtualization and packaging" },
    { name: "AWS EC2", category: "devops", context: "elastic cloud virtual machine deployments" },
    { name: "Vercel", category: "devops", context: "edge serverless runtime application hosting" },
    { name: "Git", category: "devops", context: "distributed version control and atomic commits" },
  ];

  const categories = [
    { id: "all", label: "all arsenal", color: "border-zinc-800 text-zinc-400" },
    { id: "ai", label: "ai / ml", color: "border-[#00ff88]/30 text-[#00ff88]/80" },
    { id: "frontend", label: "frontend", color: "border-cyan-500/30 text-cyan-400" },
    { id: "backend", label: "backend", color: "border-purple-500/30 text-purple-400" },
    { id: "devops", label: "devops", color: "border-orange-500/30 text-orange-400" },
  ];

  const filteredSkills = skills.filter(
    (skill) => activeTab === "all" || skill.category === activeTab
  );

  const getCategoryColor = (category: string) => {
    switch (category) {
      case "ai":
        return "bg-[#00ff88]/10 text-[#00ff88] border-[#00ff88]/30 shadow-[0_0_10px_rgba(0,255,136,0.1)]";
      case "frontend":
        return "bg-cyan-500/10 text-cyan-400 border-cyan-500/30 shadow-[0_0_10px_rgba(6,182,212,0.1)]";
      case "backend":
        return "bg-purple-500/10 text-purple-400 border-purple-500/30 shadow-[0_0_10px_rgba(168,85,247,0.1)]";
      case "devops":
        return "bg-orange-500/10 text-orange-400 border-orange-500/30 shadow-[0_0_10px_rgba(249,115,22,0.1)]";
      default:
        return "bg-zinc-800 text-zinc-300 border-zinc-700";
    }
  };

  return (
    <section
      id="section-2"
      className="min-h-screen w-full flex flex-col justify-center items-center px-6 md:px-20 py-24 relative font-mono text-white select-none z-10"
    >
      <div className="w-full max-w-5xl flex flex-col gap-10">
        <div className="flex flex-col gap-4 text-left">
          <div className="text-[#00ff88]/60 text-[10px] tracking-[0.3em] uppercase">
            // the arsenal
          </div>
          <h2 className="text-xl md:text-3xl font-light">3d skill constellation</h2>
          <p className="text-xs text-zinc-500 max-w-lg leading-relaxed">
            hover chips to highlight nodes in the 3D galaxy. drag the galaxy to rotate and explore the relationships.
          </p>
        </div>

        {/* Tab Filters */}
        <div className="flex flex-wrap gap-2 text-xs">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveTab(cat.id as any)}
              className={`px-3 py-1.5 border rounded cursor-pointer transition-all duration-300 ${
                activeTab === cat.id
                  ? cat.id === "all"
                    ? "bg-white text-black border-white"
                    : cat.id === "ai"
                    ? "bg-[#00ff88]/20 text-[#00ff88] border-[#00ff88]"
                    : cat.id === "frontend"
                    ? "bg-cyan-500/20 text-cyan-400 border-cyan-500"
                    : cat.id === "backend"
                    ? "bg-purple-500/20 text-purple-400 border-purple-500"
                    : "bg-orange-500/20 text-orange-400 border-orange-500"
                  : "bg-black/30 text-zinc-500 border-zinc-900 hover:border-zinc-700 hover:text-zinc-300"
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Skills Chips Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
          {filteredSkills.map((skill) => (
            <motion.div
              key={skill.name}
              onMouseEnter={() => setSelectedSkill(skill.name)}
              onMouseLeave={() => setSelectedSkill(null)}
              className={`p-3 border rounded-lg cursor-pointer transition-all duration-300 flex flex-col justify-between h-24 ${getCategoryColor(
                skill.category
              )} ${
                selectedSkill === skill.name
                  ? "scale-105 border-[#00ff88] bg-black/60 shadow-[0_0_20px_rgba(0,255,136,0.2)]"
                  : ""
              }`}
            >
              <span className="text-sm font-bold">{skill.name}</span>
              <span className="text-[9px] text-zinc-500 leading-normal leading-tight h-8 overflow-hidden select-none">
                {skill.context}
              </span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
