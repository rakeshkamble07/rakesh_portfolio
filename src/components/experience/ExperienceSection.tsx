"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Briefcase,
  GraduationCap,
  Calendar,
  MapPin,
  Building2,
  ChevronRight,
} from "lucide-react";
import { TechIcon } from "../ui/TechIcon";
import { PORTFOLIO_DATA } from "@/data/portfolioData";
import { sounds } from "../ui/SoundEffects";

export default function ExperienceSection() {
  const [activeView, setActiveView] = useState<"experience" | "education">("experience");

  return (
    <section id="experience" className="relative py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      {/* Header */}
      <div className="text-center max-w-3xl mx-auto mb-14">
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-indigo-50 dark:bg-indigo-500/10 border border-indigo-200 dark:border-indigo-500/30 text-indigo-700 dark:text-indigo-300 text-xs font-mono mb-4"
        >
          <Briefcase className="w-3.5 h-3.5" />
          <span>Professional Career &amp; Education</span>
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-3xl sm:text-5xl font-extrabold text-slate-950 dark:text-white tracking-tight"
        >
          Proven Track Record in <span className="text-gradient">Enterprise Engineering</span>
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-slate-700 dark:text-slate-400 text-sm sm:text-base mt-4 font-normal"
        >
          Building scalable enterprise applications for 8,000+ users using React.js, TypeScript, Python, Django, FastAPI, PostgreSQL, and RAG AI pipelines.
        </motion.p>
      </div>

      {/* Switcher Tab */}
      <div className="flex flex-col sm:flex-row items-center justify-center gap-2.5 sm:gap-3 mb-12">
        <button
          onClick={() => {
            sounds.playClick();
            setActiveView("experience");
          }}
          className={`w-full sm:w-auto flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
            activeView === "experience"
              ? "bg-indigo-600 text-white shadow-md dark:shadow-[0_0_20px_rgba(99,102,241,0.4)] border border-indigo-400/40"
              : "bg-white dark:bg-slate-900/60 border border-slate-300 dark:border-slate-800 text-slate-700 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 hover:text-slate-950 dark:hover:text-slate-200 shadow-sm"
          }`}
        >
          <Briefcase className="w-4 h-4 text-indigo-600 dark:text-cyan-400" />
          <span>Work Experience (Yokogawa)</span>
        </button>

        <button
          onClick={() => {
            sounds.playClick();
            setActiveView("education");
          }}
          className={`w-full sm:w-auto flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
            activeView === "education"
              ? "bg-indigo-600 text-white shadow-md dark:shadow-[0_0_20px_rgba(99,102,241,0.4)] border border-indigo-400/40"
              : "bg-white dark:bg-slate-900/60 border border-slate-300 dark:border-slate-800 text-slate-700 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 hover:text-slate-950 dark:hover:text-slate-200 shadow-sm"
          }`}
        >
          <GraduationCap className="w-4 h-4 text-purple-600 dark:text-purple-400" />
          <span>Education (B.Tech CS)</span>
        </button>
      </div>

      {/* Content Area */}
      <div className="max-w-4xl mx-auto">
        <AnimatePresence mode="wait">
          {activeView === "experience" ? (
            <motion.div
              key="experience-timeline"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.4 }}
              className="relative space-y-8"
            >
              {PORTFOLIO_DATA.experience.map((exp, idx) => (
                <div
                  key={idx}
                  className="glass-panel rounded-3xl p-6 sm:p-8 relative overflow-hidden"
                >
                  {/* Top Glowing Accent Line */}
                  <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-indigo-500 via-cyan-400 to-purple-500" />

                  {/* Company & Role Header */}
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-slate-200 dark:border-slate-800">
                    <div className="flex items-start gap-4">
                      <div className="w-12 h-12 rounded-2xl bg-indigo-50 dark:bg-indigo-600/20 border border-indigo-200 dark:border-indigo-500/30 flex items-center justify-center text-indigo-600 dark:text-indigo-400 shrink-0 shadow-sm">
                        <Building2 className="w-6 h-6" />
                      </div>
                      <div>
                        <h3 className="text-xl sm:text-2xl font-bold text-slate-950 dark:text-white flex items-center gap-2">
                          {exp.company}
                          {exp.isCurrent && (
                            <span className="px-2.5 py-0.5 rounded-full text-[10px] font-mono bg-emerald-50 dark:bg-emerald-500/15 text-emerald-700 dark:text-emerald-400 border border-emerald-200 dark:border-emerald-500/30 font-semibold">
                              Current Role
                            </span>
                          )}
                        </h3>
                        <p className="text-sm font-bold text-indigo-700 dark:text-cyan-300 mt-0.5">{exp.role}</p>
                        <p className="text-xs text-slate-600 dark:text-slate-400 mt-0.5 font-medium">{exp.department}</p>
                      </div>
                    </div>

                    <div className="flex flex-col sm:items-end gap-1 text-xs font-mono text-slate-600 dark:text-slate-400">
                      <span className="flex items-center gap-1.5 bg-slate-100 dark:bg-slate-900/80 px-3 py-1 rounded-lg border border-slate-200 dark:border-slate-800 font-medium">
                        <Calendar className="w-3.5 h-3.5 text-indigo-600 dark:text-indigo-400" />
                        {exp.period}
                      </span>
                      <span className="flex items-center gap-1.5">
                        <MapPin className="w-3.5 h-3.5 text-slate-500" />
                        {exp.location}
                      </span>
                    </div>
                  </div>

                  {/* Accomplishments Bullets */}
                  <div className="py-6 space-y-3.5">
                    <div className="text-xs font-mono text-slate-600 dark:text-slate-400 uppercase tracking-wider mb-2 font-semibold">
                      Key Contributions &amp; Architectural Milestones:
                    </div>
                    {exp.achievements.map((ach, aIdx) => (
                      <div key={aIdx} className="flex items-start gap-3 text-xs sm:text-sm text-slate-800 dark:text-slate-300 font-normal">
                        <div className="p-1 rounded-md bg-indigo-50 dark:bg-indigo-500/10 text-indigo-600 dark:text-cyan-400 shrink-0 mt-0.5">
                          <ChevronRight className="w-3.5 h-3.5" />
                        </div>
                        <span className="leading-relaxed">{ach}</span>
                      </div>
                    ))}
                  </div>

                  {/* Tech Tags */}
                  <div className="pt-6 border-t border-slate-200 dark:border-slate-800/80">
                    <div className="text-xs font-mono text-slate-600 dark:text-slate-400 mb-2 font-semibold">Tech Stack Leveraged:</div>
                    <div className="flex flex-wrap gap-2">
                      {exp.technologies.map((tech, tIdx) => (
                        <span
                          key={tIdx}
                          className="inline-flex items-center gap-1.5 px-3 py-1 rounded-xl text-xs font-mono bg-slate-100 dark:bg-slate-900 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-800 font-medium"
                        >
                          <TechIcon name={tech} className="w-3 h-3 shrink-0" />
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </motion.div>
          ) : (
            <motion.div
              key="education-view"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.4 }}
              className="space-y-6"
            >
              {PORTFOLIO_DATA.education.map((edu, idx) => (
                <div
                  key={idx}
                  className="glass-panel rounded-3xl p-6 sm:p-8 relative overflow-hidden"
                >
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-slate-200 dark:border-slate-800">
                    <div className="flex items-start gap-4">
                      <div className="w-12 h-12 rounded-2xl bg-purple-50 dark:bg-purple-600/20 border border-purple-200 dark:border-purple-500/30 flex items-center justify-center text-purple-600 dark:text-purple-400 shrink-0">
                        <GraduationCap className="w-6 h-6" />
                      </div>
                      <div>
                        <h3 className="text-xl sm:text-2xl font-bold text-slate-950 dark:text-white">
                          {edu.degree}
                        </h3>
                        <p className="text-sm font-bold text-purple-700 dark:text-purple-300 mt-0.5">
                          {edu.institution}
                        </p>
                      </div>
                    </div>

                    <div className="flex flex-col sm:items-end gap-1 text-xs font-mono text-slate-600 dark:text-slate-400">
                      <span className="flex items-center gap-1.5 bg-slate-100 dark:bg-slate-900/80 px-3 py-1 rounded-lg border border-slate-200 dark:border-slate-800 font-medium">
                        <Calendar className="w-3.5 h-3.5 text-purple-600 dark:text-purple-400" />
                        {edu.period}
                      </span>
                      <span className="flex items-center gap-1.5">
                        <MapPin className="w-3.5 h-3.5 text-slate-500" />
                        {edu.location}
                      </span>
                    </div>
                  </div>

                  <div className="py-6 space-y-2.5">
                    {edu.details.map((detail, dIdx) => (
                      <div key={dIdx} className="flex items-start gap-3 text-xs sm:text-sm text-slate-800 dark:text-slate-300 font-normal">
                        <span className="text-purple-600 dark:text-purple-400 font-bold">•</span>
                        <span>{detail}</span>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
