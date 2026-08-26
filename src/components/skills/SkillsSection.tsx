"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Code2,
  Cpu,
  Palette,
  Zap,
  Sparkles,
  Wrench,
  CheckCircle2,
  Layers,
  Award,
} from "lucide-react";
import { PORTFOLIO_DATA } from "@/data/portfolioData";
import { sounds } from "../ui/SoundEffects";
import SpotlightCard from "../ui/SpotlightCard";

export default function SkillsSection() {
  const [activeTab, setActiveTab] = useState<string>("All");

  const iconMap: Record<string, React.ElementType> = {
    Code2,
    Cpu,
    Palette,
    Zap,
    Sparkles,
    Wrench,
  };

  const tabs = [
    "All",
    "Frontend Core",
    "State & Data Flow",
    "Styling & Design Systems",
    "Performance & Architecture",
    "AI & Innovation",
    "Cloud, Tools & Testing",
  ];

  const filteredCategories = PORTFOLIO_DATA.skillCategories.filter((cat) => {
    if (activeTab !== "All" && cat.name !== activeTab) return false;
    return true;
  });

  return (
    <section id="skills" className="relative py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      {/* Section Header */}
      <div className="text-center max-w-3xl mx-auto mb-14">
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 text-xs font-mono mb-4"
        >
          <Award className="w-3.5 h-3.5" />
          <span>Technical Skill Matrix &amp; Competencies</span>
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight"
        >
          Mastery Built for <span className="text-gradient">Scale &amp; Performance</span>
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-slate-400 text-sm sm:text-base mt-4"
        >
          2.5+ years of hands-on production engineering with deep mastery across React, TypeScript, state architectures, real-time streaming, and bundle optimizations.
        </motion.p>
      </div>

      {/* Filter Tabs */}
      <div className="flex flex-wrap items-center justify-center gap-2 mb-10">
        {tabs.map((tab) => (
          <button
            key={tab}
            onClick={() => {
              sounds.playClick();
              setActiveTab(tab);
            }}
            className={`px-4 py-2 rounded-xl text-xs font-medium transition-all cursor-pointer ${
              activeTab === tab
                ? "bg-gradient-to-r from-indigo-600 to-cyan-600 text-white font-semibold shadow-[0_0_15px_rgba(99,102,241,0.35)] border border-indigo-400/40"
                : "bg-slate-900/60 border border-slate-800 text-slate-400 hover:bg-slate-800 hover:text-slate-200"
            }`}
          >
            {tab}
          </button>
        ))}
      </div>

      {/* Category Grid with 3D Spotlight Tilt Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <AnimatePresence mode="popLayout">
          {filteredCategories.map((category, catIdx) => {
            const Icon = iconMap[category.iconName] || Layers;
            return (
              <motion.div
                key={category.name}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.4, delay: catIdx * 0.08 }}
              >
                <SpotlightCard
                  spotlightColor="rgba(99, 102, 241, 0.25)"
                  className="h-full flex flex-col justify-between hover:border-indigo-500/40"
                >
                  <div>
                    {/* Category Header */}
                    <div className="flex items-center gap-3 pb-4 mb-4 border-b border-slate-800/80">
                      <div className="w-10 h-10 rounded-xl bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center text-indigo-400">
                        <Icon className="w-5 h-5" />
                      </div>
                      <div>
                        <h3 className="text-base font-bold text-white">{category.name}</h3>
                        <p className="text-[11px] text-slate-400 line-clamp-1">
                          {category.description}
                        </p>
                      </div>
                    </div>

                    {/* Skills List with Animated Progress Bars */}
                    <div className="space-y-4">
                      {category.skills.map((skill, sIdx) => (
                        <div key={sIdx} className="space-y-1.5">
                          <div className="flex items-center justify-between text-xs">
                            <span className="font-semibold text-slate-200 flex items-center gap-1.5">
                              {skill.highlight && (
                                <CheckCircle2 className="w-3.5 h-3.5 text-cyan-400" />
                              )}
                              {skill.name}
                            </span>
                            <div className="flex items-center gap-2">
                              <span className="text-[10px] font-mono px-1.5 py-0.2 rounded bg-slate-800 text-slate-400 border border-slate-700">
                                {skill.tag}
                              </span>
                              <span className="font-mono text-slate-300 font-bold">
                                {skill.level}%
                              </span>
                            </div>
                          </div>

                          {/* Progress Meter */}
                          <div className="w-full h-2 bg-slate-900 rounded-full overflow-hidden border border-slate-800">
                            <motion.div
                              initial={{ width: 0 }}
                              whileInView={{ width: `${skill.level}%` }}
                              viewport={{ once: true }}
                              transition={{ duration: 0.8, delay: sIdx * 0.05 }}
                              className={`h-full rounded-full ${
                                skill.highlight
                                  ? "bg-gradient-to-r from-indigo-500 to-cyan-400 shadow-[0_0_8px_rgba(6,182,212,0.5)]"
                                  : "bg-gradient-to-r from-slate-600 to-indigo-500"
                              }`}
                            />
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Bottom Highlight Tag */}
                  <div className="mt-6 pt-3 border-t border-slate-800/80 flex items-center justify-between text-[11px] font-mono text-slate-400">
                    <span>Production Ready</span>
                    <span className="text-cyan-400">WCAG &amp; RTL Tested</span>
                  </div>
                </SpotlightCard>
              </motion.div>
            );
          })}
        </AnimatePresence>
      </div>

      {/* Special Highlights Bar */}
      <div className="mt-12 glass-panel p-6 rounded-3xl border border-indigo-500/20 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {PORTFOLIO_DATA.certificationsAndHighlights.map((hl, idx) => (
          <div key={idx} className="flex items-start gap-3">
            <div className="p-1.5 rounded-lg bg-cyan-500/10 text-cyan-400 shrink-0 mt-0.5">
              <CheckCircle2 className="w-4 h-4" />
            </div>
            <p className="text-xs text-slate-300 leading-relaxed font-medium">{hl}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
