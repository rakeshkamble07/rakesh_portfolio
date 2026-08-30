"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  Layers,
  Sparkles,
  ArrowRight,
  Info,
} from "lucide-react";
import { TechIcon } from "../ui/TechIcon";
import { PORTFOLIO_DATA } from "@/data/portfolioData";
import { usePortfolioTheme } from "../ui/ThemeContext";
import { sounds } from "../ui/SoundEffects";
import SpotlightCard from "../ui/SpotlightCard";
import AnimatedCounter from "../ui/AnimatedCounter";

export default function ProjectsSection() {
  const { setActiveProjectModalId } = usePortfolioTheme();
  const [activeFilter, setActiveFilter] = useState<string>("All");

  const categories = ["All", "Enterprise", "AI & Real-time", "Backend & Cloud", "Performance & UI"];

  const filteredProjects = PORTFOLIO_DATA.projects.filter((p) => {
    if (activeFilter !== "All" && p.category !== activeFilter) return false;
    return true;
  });

  const handleOpenModal = (projectId: string) => {
    sounds.playClick();
    setActiveProjectModalId(projectId);
  };

  const handleScrollToDemos = () => {
    sounds.playClick();
    const el = document.getElementById("demos");
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section id="projects" className="relative py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      {/* Header */}
      <div className="text-center max-w-3xl mx-auto mb-14">
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-indigo-50 dark:bg-cyan-500/10 border border-indigo-200 dark:border-cyan-500/30 text-indigo-700 dark:text-cyan-400 text-xs font-mono mb-4"
        >
          <Layers className="w-3.5 h-3.5" />
          <span>Production Projects &amp; Architectures</span>
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-3xl sm:text-5xl font-extrabold text-slate-950 dark:text-white tracking-tight"
        >
          Built for <span className="text-gradient">Scale, Speed &amp; Reliability</span>
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-slate-700 dark:text-slate-300 text-sm sm:text-base mt-4 font-normal"
        >
          Enterprise full-stack platforms, real-time RAG AI streaming pipelines, asynchronous FastAPI/Django microservices, and 100K+ record virtualized telemetry explorers.
        </motion.p>
      </div>

      {/* Category Tabs */}
      <div className="flex flex-wrap items-center justify-center gap-2 mb-12">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => {
              sounds.playClick();
              setActiveFilter(cat);
            }}
            className={`px-4 py-2 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
              activeFilter === cat
                ? "bg-indigo-600 text-white shadow-md dark:shadow-[0_0_15px_rgba(99,102,241,0.35)] border border-indigo-400/40"
                : "bg-white dark:bg-slate-900/60 border border-slate-300 dark:border-slate-800 text-slate-700 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 hover:text-slate-950 dark:hover:text-slate-200 shadow-sm"
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Projects Grid with 3D Spotlight Tilt Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {filteredProjects.map((project, idx) => (
          <motion.div
            key={project.id}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: idx * 0.1 }}
          >
            <SpotlightCard
              className="h-full flex flex-col justify-between group"
            >
              <div>
                {/* Card Header */}
                <div className="flex items-center justify-between gap-3 mb-4">
                  <span className="px-3 py-1 rounded-full text-xs font-mono bg-indigo-50 dark:bg-indigo-500/10 text-indigo-700 dark:text-indigo-300 border border-indigo-200 dark:border-indigo-500/30 font-semibold">
                    {project.category}
                  </span>
                  {project.featured && (
                    <span className="flex items-center gap-1 text-[11px] font-mono text-cyan-800 dark:text-cyan-300 bg-cyan-50 dark:bg-cyan-500/10 px-2.5 py-0.5 rounded-full border border-cyan-300 dark:border-cyan-500/30 font-medium">
                      <Sparkles className="w-3 h-3" /> Featured Production
                    </span>
                  )}
                </div>

                {/* Title & Tagline */}
                <h3 className="text-xl sm:text-2xl font-bold text-slate-950 dark:text-white group-hover:text-indigo-600 dark:group-hover:text-cyan-300 transition-colors">
                  {project.title}
                </h3>
                <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-300 mt-2 leading-relaxed font-normal">
                  {project.tagline}
                </p>

                {/* Impact Metrics Banner */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 my-6">
                  {project.impactMetrics.map((m, mIdx) => (
                    <div
                      key={mIdx}
                      className="bg-slate-50 dark:bg-slate-900/80 p-2.5 rounded-xl border border-slate-200 dark:border-slate-800/80 text-center shadow-sm min-w-0 overflow-hidden flex flex-col justify-center"
                      title={`${m.label}: ${m.value}`}
                    >
                      <div className="text-sm sm:text-base font-bold font-mono text-indigo-700 dark:text-cyan-300 truncate leading-snug">
                        <AnimatedCounter value={m.value} duration={1200} />
                      </div>
                      <div className="text-[10px] text-slate-600 dark:text-slate-400 font-mono truncate font-medium mt-0.5">{m.label}</div>
                    </div>
                  ))}
                </div>

                {/* Key Architecture Bullets */}
                <div className="space-y-2 mb-6">
                  {project.bulletPoints.slice(0, 2).map((bp, bpIdx) => (
                    <div key={bpIdx} className="flex items-start gap-2 text-xs text-slate-700 dark:text-slate-300 font-normal">
                      <span className="text-indigo-600 dark:text-cyan-400 font-bold">•</span>
                      <span className="line-clamp-2">{bp}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Bottom Actions & Stack */}
              <div>
                {/* Tech Stack Pills */}
                <div className="flex flex-wrap gap-1.5 pt-4 mb-5 border-t border-slate-200 dark:border-slate-800/80">
                  {project.techStack.map((t, tIdx) => (
                    <span
                      key={tIdx}
                      className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-[11px] font-mono bg-slate-100 dark:bg-slate-900 text-slate-700 dark:text-slate-400 border border-slate-200 dark:border-slate-800 font-medium"
                    >
                      <TechIcon name={t} className="w-3 h-3 shrink-0" />
                      {t}
                    </span>
                  ))}
                </div>

                {/* Action Buttons */}
                <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
                  <button
                    onClick={() => handleOpenModal(project.id)}
                    className="flex items-center gap-1.5 text-xs font-semibold text-slate-800 dark:text-slate-300 hover:text-indigo-700 dark:hover:text-white hover:underline transition-colors cursor-pointer"
                  >
                    <Info className="w-4 h-4 text-indigo-600 dark:text-indigo-400" />
                    <span>Architecture Deep-Dive</span>
                  </button>

                  {project.demoType && (
                    <button
                      onClick={handleScrollToDemos}
                      className="px-3.5 py-1.5 rounded-xl bg-gradient-to-r from-indigo-600 to-cyan-600 hover:from-indigo-500 hover:to-cyan-500 text-white text-xs font-semibold flex items-center gap-1.5 shadow-sm dark:shadow-[0_0_12px_rgba(99,102,241,0.3)] transition-all active:scale-95 cursor-pointer"
                    >
                      <Sparkles className="w-3.5 h-3.5 text-cyan-300" />
                      <span>Try Demo</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  )}
                </div>
              </div>
            </SpotlightCard>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
