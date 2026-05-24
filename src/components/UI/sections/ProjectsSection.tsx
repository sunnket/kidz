"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ExternalLink, X } from "lucide-react";

const GithubIcon = () => (
  <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
    <path d="M9 18c-4.51 2-5-2-7-2" />
  </svg>
);

type Project = {
  title: string;
  tagline: string;
  desc: string;
  tech: string[];
  github?: string;
  live?: string;
  status?: string;
};

export const ProjectsSection: React.FC = () => {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  const projects: Project[] = [
    {
      title: "SkillCity",
      tagline: "MCP/Skills discovery platform.",
      desc: "An open-source registry and discovery platform for Model Context Protocol (MCP) servers and AI skill definitions. Often called 'the npm for AI skills.' Features semantic search, categorization, and automatic developer setup profiles.",
      tech: ["React", "Node.js", "Express", "TailwindCSS", "PostgreSQL"],
      github: "https://github.com/openclaw/openclaw",
      live: "https://skillcity.dev", // Mock link
    },
    {
      title: "Messangong",
      tagline: "Encrypted messaging app.",
      desc: "A client-side encrypted chat application utilizing the Signal Protocol and AES-256-GCM. Ensures end-to-end messaging privacy. Features self-destructing text, encrypted file attachments, and metadata-free delivery protocols.",
      tech: ["Next.js", "Web Crypto API", "WebSocket", "TailwindCSS"],
      status: "In Development",
    },
    {
      title: "Scholara",
      tagline: "Two-sided academic research internship platform.",
      desc: "Conjoins students and research professors. Features 'Cold Pitch Mode' where students upload research pitches that match with professors using OpenAI embeddings, facilitating recruitment before active listings exist.",
      tech: ["Next.js", "Supabase", "OpenAI embeddings", "TailwindCSS"],
      github: "https://github.com/sanketx/scholara",
    },
    {
      title: "SkillMD",
      tagline: "AI skill intelligence platform.",
      desc: "Enterprise platform analyzing developer capabilities, code commits, and project specs. Evaluates skills alignment and recommends optimal tech training trajectories. Deployed with high scalability.",
      tech: ["FastAPI", "React", "Docker", "AWS EC2", "PostgreSQL"],
      github: "https://github.com/sanketx/skillmd",
    },
    {
      title: "StartupLens",
      tagline: "AI startup analysis tool.",
      desc: "Leverages LangChain and Gemini API to scrape public pitch decks, financial profiles, and market competitors. Generates a comprehensive 10-page investor analysis and viability report in seconds.",
      tech: ["Python", "FastAPI", "LangChain", "Gemini API", "Next.js"],
      github: "https://github.com/sanketx/startuplens",
    },
    {
      title: "PGVerify",
      tagline: "Student housing trust & verification platform.",
      desc: "Verifies student landlords, checks lease validity, and maintains a decentralized rating database. Eliminates security deposit scams and guarantees tenant-landlord contract compliance.",
      tech: ["Next.js", "Node.js", "MongoDB", "TailwindCSS"],
      github: "https://github.com/sanketx/pgverify",
    },
  ];

  return (
    <section
      id="section-3"
      className="min-h-screen w-full flex flex-col justify-center items-center px-6 md:px-20 py-24 relative font-mono text-white select-none z-10"
    >
      <div className="w-full max-w-5xl flex flex-col gap-10">
        <div className="flex flex-col gap-4 text-left">
          <div className="text-[#00ff88]/60 text-[10px] tracking-[0.3em] uppercase">
            // the creations
          </div>
          <h2 className="text-xl md:text-3xl font-light">projects helix</h2>
          <p className="text-xs text-zinc-500 max-w-lg leading-relaxed">
            click cards to inspect structural layers, source code, and live instances.
          </p>
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((proj) => (
            <motion.div
              key={proj.title}
              whileHover={{
                y: -6,
                rotateX: 4,
                rotateY: -4,
                boxShadow: "0 20px 40px rgba(0,255,136,0.1)",
              }}
              style={{ transformStyle: "preserve-3d", perspective: 1000 }}
              onClick={() => setSelectedProject(proj)}
              className="p-6 border border-zinc-800 bg-black/45 backdrop-blur-md rounded-lg cursor-pointer flex flex-col justify-between h-72 hover:border-[#00ff88]/40 transition-all duration-300 shadow-[0_4px_24px_rgba(0,0,0,0.5)] group"
            >
              <div>
                <div className="flex justify-between items-center mb-4">
                  <h3 className="text-lg font-bold text-white group-hover:text-[#00ff88] transition-colors">
                    {proj.title}
                  </h3>
                  {proj.status ? (
                    <span className="text-[8px] border border-orange-500/50 text-orange-400 bg-orange-500/10 px-1.5 py-0.5 rounded">
                      {proj.status}
                    </span>
                  ) : (
                    <span className="text-[8px] border border-[#00ff88]/30 text-[#00ff88]/60 bg-[#00ff88]/5 px-1.5 py-0.5 rounded">
                      ready
                    </span>
                  )}
                </div>
                <p className="text-xs text-[#00ff88]/80 mb-3">{proj.tagline}</p>
                <p className="text-[11px] text-zinc-400 leading-normal line-clamp-4">
                  {proj.desc}
                </p>
              </div>

              <div className="flex flex-wrap gap-1.5 mt-4">
                {proj.tech.slice(0, 3).map((t) => (
                  <span key={t} className="text-[8px] bg-zinc-900 border border-zinc-800 text-zinc-400 px-1.5 py-0.5 rounded">
                    {t}
                  </span>
                ))}
                {proj.tech.length > 3 && (
                  <span className="text-[8px] text-zinc-600 px-1.5 py-0.5">
                    +{proj.tech.length - 3}
                  </span>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Project Details Modal */}
      <AnimatePresence>
        {selectedProject && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            {/* Blurring backdrop */}
            <motion.div
              className="fixed inset-0 bg-black/80 backdrop-blur-lg"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedProject(null)}
            />

            <motion.div
              initial={{ scale: 0.9, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.9, opacity: 0, y: 20 }}
              transition={{ type: "spring", damping: 25, stiffness: 200 }}
              className="bg-[#0c0c0c] border border-[#00ff88]/30 rounded-lg p-6 md:p-8 w-full max-w-2xl overflow-hidden relative shadow-[0_0_50px_rgba(0,255,136,0.15)] z-10"
            >
              <button
                onClick={() => setSelectedProject(null)}
                className="absolute top-4 right-4 text-zinc-500 hover:text-white transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="flex flex-col gap-6">
                <div>
                  <div className="flex items-center gap-3 mb-2">
                    <h2 className="text-xl md:text-2xl font-bold text-white">
                      {selectedProject.title}
                    </h2>
                    {selectedProject.status && (
                      <span className="text-[9px] border border-orange-500/50 text-orange-400 bg-orange-500/10 px-2 py-0.5 rounded">
                        {selectedProject.status}
                      </span>
                    )}
                  </div>
                  <p className="text-sm text-[#00ff88]">{selectedProject.tagline}</p>
                </div>

                <p className="text-xs md:text-sm text-zinc-300 leading-relaxed font-sans">
                  {selectedProject.desc}
                </p>

                <div>
                  <h4 className="text-xs text-zinc-500 uppercase tracking-widest mb-2">// architecture stack</h4>
                  <div className="flex flex-wrap gap-2">
                    {selectedProject.tech.map((t) => (
                      <span key={t} className="text-xs bg-zinc-900 border border-zinc-800 text-zinc-300 px-2 py-1 rounded">
                        {t}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="flex items-center gap-4 border-t border-zinc-900 pt-6 mt-2">
                  {selectedProject.github && (
                    <a
                      href={selectedProject.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-xs text-white border border-zinc-800 hover:border-[#00ff88]/40 hover:text-[#00ff88] px-4 py-2 rounded flex items-center gap-2 bg-black/40 transition-colors"
                    >
                      <GithubIcon />
                      <span>github source</span>
                    </a>
                  )}

                  {selectedProject.live && (
                    <a
                      href={selectedProject.live}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-xs bg-[#00ff88]/10 border border-[#00ff88]/30 text-[#00ff88] hover:bg-[#00ff88]/20 px-4 py-2 rounded flex items-center gap-2 transition-colors"
                    >
                      <ExternalLink className="w-4 h-4" />
                      <span>live instance</span>
                    </a>
                  )}
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
};
