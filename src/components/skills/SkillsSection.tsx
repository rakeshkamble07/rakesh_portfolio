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
  Star,
} from "lucide-react";
import { PORTFOLIO_DATA } from "@/data/portfolioData";
import { sounds } from "../ui/SoundEffects";
import { TechIcon } from "../ui/TechIcon";

/* ── Proficiency tier config ── */
const TIER_CONFIG: Record<string, { label: string; color: string; bg: string; darkBg: string; dot: string }> = {
  Expert: {
    label: "Expert",
    color: "text-indigo-700 dark:text-indigo-300",
    bg: "bg-indigo-50 border-indigo-200",
    darkBg: "dark:bg-indigo-500/10 dark:border-indigo-500/30",
    dot: "bg-indigo-500 dark:bg-indigo-400",
  },
  Advanced: {
    label: "Advanced",
    color: "text-cyan-700 dark:text-cyan-300",
    bg: "bg-cyan-50 border-cyan-200",
    darkBg: "dark:bg-cyan-500/10 dark:border-cyan-500/30",
    dot: "bg-cyan-500 dark:bg-cyan-400",
  },
  Proficient: {
    label: "Proficient",
    color: "text-emerald-700 dark:text-emerald-300",
    bg: "bg-emerald-50 border-emerald-200",
    darkBg: "dark:bg-emerald-500/10 dark:border-emerald-500/30",
    dot: "bg-emerald-500 dark:bg-emerald-400",
  },
};

export default function SkillsSection() {
  const [activeTab, setActiveTab] = useState<string>("All");

  const iconMap: Record<string, React.ElementType> = {
    Code2,
    Cpu,
    Palette,
    Zap,
    Sparkles,
    Wrench,
    Layers,
    Server: Cpu,
  };

  const tabs = ["All", ...PORTFOLIO_DATA.skillCategories.map((c) => c.name)];

  const filteredCategories =
    activeTab === "All"
      ? PORTFOLIO_DATA.skillCategories
      : PORTFOLIO_DATA.skillCategories.filter((c) => c.name === activeTab);

  return (
    <section id="skills" className="relative py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      {/* ── Header ── */}
      <div className="text-center max-w-3xl mx-auto mb-14">
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-indigo-50 dark:bg-cyan-500/10 border border-indigo-200 dark:border-cyan-500/30 text-indigo-700 dark:text-cyan-400 text-xs font-mono mb-4"
        >
          <Award className="w-3.5 h-3.5" />
          <span>Technical Skill Matrix &amp; Competencies</span>
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-3xl sm:text-5xl font-extrabold text-slate-950 dark:text-white tracking-tight"
        >
          Mastery Built for{" "}
          <span className="text-gradient">Scale &amp; Performance</span>
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-slate-700 dark:text-slate-400 text-sm sm:text-base mt-4 font-normal"
        >
          {PORTFOLIO_DATA.personal.yearsOfExp} years of hands-on production engineering across React.js, TypeScript, Python, Django, FastAPI, RAG AI pipelines, PostgreSQL, and cloud DevOps.
        </motion.p>

        {/* Legend */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="flex items-center justify-center gap-4 mt-5 flex-wrap"
        >
          {Object.values(TIER_CONFIG).map((t) => (
            <span key={t.label} className="flex items-center gap-1.5 text-xs font-semibold text-slate-600 dark:text-slate-400">
              <span className={`w-2 h-2 rounded-full ${t.dot}`} />
              {t.label}
            </span>
          ))}
        </motion.div>
      </div>

      {/* ── Filter Tabs ── */}
      <div className="flex flex-wrap items-center justify-center gap-2 mb-10">
        {tabs.map((tab) => (
          <button
            key={tab}
            onClick={() => {
              sounds.playClick();
              setActiveTab(tab);
            }}
            className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
              activeTab === tab
                ? "bg-indigo-600 text-white shadow-sm"
                : "bg-white dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 hover:text-slate-900 dark:hover:text-white"
            }`}
          >
            {tab}
          </button>
        ))}
      </div>

      {/* ── Skill Category Cards ── */}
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
                transition={{ duration: 0.35, delay: catIdx * 0.07 }}
                className="bg-white dark:bg-slate-900/60 rounded-2xl border border-slate-200 dark:border-slate-800 p-6 flex flex-col gap-5 shadow-sm hover:shadow-md dark:hover:shadow-slate-900 transition-shadow"
              >
                {/* Card header */}
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-xl bg-indigo-50 dark:bg-indigo-500/10 border border-indigo-100 dark:border-indigo-500/20 flex items-center justify-center text-indigo-600 dark:text-indigo-400 shrink-0">
                    <Icon className="w-4.5 h-4.5 w-[18px] h-[18px]" />
                  </div>
                  <div className="min-w-0">
                    <h3 className="text-sm font-bold text-slate-950 dark:text-white leading-tight">
                      {category.name}
                    </h3>
                    <p className="text-[11px] text-slate-500 dark:text-slate-400 truncate font-normal">
                      {category.description}
                    </p>
                  </div>
                </div>

                {/* ── Skill Tag Grid ── */}
                <div className="flex flex-wrap gap-2">
                  {category.skills.map((skill, sIdx) => {
                    const tier = TIER_CONFIG[skill.tag] ?? TIER_CONFIG.Proficient;
                    return (
                      <motion.span
                        key={sIdx}
                        initial={{ opacity: 0, scale: 0.85 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.25, delay: sIdx * 0.04 }}
                        className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-[11px] font-semibold border ${tier.bg} ${tier.darkBg} ${tier.color} transition-all hover:scale-105 cursor-default`}
                      >
                        {/* Tech brand icon OR proficiency dot */}
                        <TechIcon name={skill.name} className="w-3 h-3 shrink-0" />
                        {skill.highlight && (
                          <Star className="w-2.5 h-2.5 fill-current opacity-60 shrink-0" />
                        )}
                        {skill.name}
                      </motion.span>
                    );
                  })}
                </div>

                {/* Card footer */}
                <div className="mt-auto pt-3 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between text-[10px] font-mono text-slate-500 dark:text-slate-500">
                  <span>{category.skills.length} skills</span>
                  <span className="text-indigo-600 dark:text-indigo-400 font-semibold">Production Ready</span>
                </div>
              </motion.div>
            );
          })}
        </AnimatePresence>
      </div>

      {/* ── Highlights Bar ── */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="mt-10 bg-white dark:bg-slate-900/60 border border-indigo-100 dark:border-indigo-500/20 rounded-2xl p-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 shadow-sm"
      >
        {PORTFOLIO_DATA.certificationsAndHighlights.map((hl, idx) => (
          <div key={idx} className="flex items-start gap-3">
            <div className="p-1.5 rounded-lg bg-indigo-50 dark:bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 shrink-0 mt-0.5">
              <CheckCircle2 className="w-3.5 h-3.5" />
            </div>
            <p className="text-xs text-slate-700 dark:text-slate-300 leading-relaxed font-medium">{hl}</p>
          </div>
        ))}
      </motion.div>
    </section>
  );
}
