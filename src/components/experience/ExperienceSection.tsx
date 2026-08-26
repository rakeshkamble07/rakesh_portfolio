"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Briefcase,
  GraduationCap,
  Calendar,
  MapPin,
  CheckCircle2,
  Building2,
  Sparkles,
  ChevronRight,
} from "lucide-react";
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
          className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-indigo-500/10 border border-indigo-500/30 text-indigo-300 text-xs font-mono mb-4"
        >
          <Briefcase className="w-3.5 h-3.5" />
          <span>Professional Career &amp; Education</span>
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight"
        >
          Proven Track Record in <span className="text-gradient">Enterprise Engineering</span>
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-slate-400 text-sm sm:text-base mt-4"
        >
          Delivering enterprise-scale platforms with high reliability, performance optimization, and modern React architectures.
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
              ? "bg-indigo-600 text-white shadow-[0_0_20px_rgba(99,102,241,0.4)] border border-indigo-400/40"
              : "bg-slate-900/60 border border-slate-800 text-slate-400 hover:bg-slate-800 hover:text-slate-200"
          }`}
        >
          <Briefcase className="w-4 h-4 text-cyan-400" />
          <span>Work Experience (Yokogawa)</span>
        </button>

        <button
          onClick={() => {
            sounds.playClick();
            setActiveView("education");
          }}
          className={`w-full sm:w-auto flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
            activeView === "education"
              ? "bg-indigo-600 text-white shadow-[0_0_20px_rgba(99,102,241,0.4)] border border-indigo-400/40"
              : "bg-slate-900/60 border border-slate-800 text-slate-400 hover:bg-slate-800 hover:text-slate-200"
          }`}
        >
          <GraduationCap className="w-4 h-4 text-purple-400" />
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
                  className="glass-panel rounded-3xl p-6 sm:p-8 border border-indigo-500/30 relative overflow-hidden"
                >
                  {/* Top Glowing Accent Line */}
                  <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-indigo-500 via-cyan-400 to-purple-500" />

                  {/* Company & Role Header */}
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-slate-800">
                    <div className="flex items-start gap-4">
                      <div className="w-12 h-12 rounded-2xl bg-indigo-600/20 border border-indigo-500/30 flex items-center justify-center text-indigo-400 shrink-0 shadow-[0_0_15px_rgba(99,102,241,0.2)]">
                        <Building2 className="w-6 h-6" />
                      </div>
                      <div>
                        <h3 className="text-xl sm:text-2xl font-bold text-white flex items-center gap-2">
                          {exp.company}
                          {exp.isCurrent && (
                            <span className="px-2.5 py-0.5 rounded-full text-[10px] font-mono bg-emerald-500/15 text-emerald-400 border border-emerald-500/30">
                              Current Role
                            </span>
                          )}
                        </h3>
                        <p className="text-sm font-semibold text-cyan-300 mt-0.5">{exp.role}</p>
                        <p className="text-xs text-slate-400 mt-0.5">{exp.department}</p>
                      </div>
                    </div>

                    <div className="flex flex-col sm:items-end gap-1 text-xs font-mono text-slate-400">
                      <span className="flex items-center gap-1.5 bg-slate-900/80 px-3 py-1 rounded-lg border border-slate-800">
                        <Calendar className="w-3.5 h-3.5 text-indigo-400" />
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
                    <div className="text-xs font-mono text-slate-400 uppercase tracking-wider mb-2">
                      Key Contributions &amp; Architectural Milestones:
                    </div>
                    {exp.achievements.map((ach, aIdx) => (
                      <div key={aIdx} className="flex items-start gap-3 text-xs sm:text-sm text-slate-300">
                        <div className="p-1 rounded-md bg-indigo-500/10 text-cyan-400 shrink-0 mt-0.5">
                          <ChevronRight className="w-3.5 h-3.5" />
                        </div>
                        <span className="leading-relaxed">{ach}</span>
                      </div>
                    ))}
                  </div>

                  {/* Tech Tags */}
                  <div className="pt-6 border-t border-slate-800/80">
                    <div className="text-xs font-mono text-slate-400 mb-2">Tech Stack Leveraged:</div>
                    <div className="flex flex-wrap gap-2">
                      {exp.technologies.map((tech, tIdx) => (
                        <span
                          key={tIdx}
                          className="px-3 py-1 rounded-xl text-xs font-mono bg-slate-900 border border-slate-800 text-slate-300 hover:border-indigo-500/40 hover:text-cyan-300 transition-colors"
                        >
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
              key="education-timeline"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.4 }}
              className="space-y-6"
            >
              {PORTFOLIO_DATA.education.map((edu, idx) => (
                <div
                  key={idx}
                  className="glass-panel rounded-3xl p-6 sm:p-8 border border-purple-500/30 relative overflow-hidden"
                >
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-slate-800">
                    <div className="flex items-start gap-4">
                      <div className="w-12 h-12 rounded-2xl bg-purple-600/20 border border-purple-500/30 flex items-center justify-center text-purple-400 shrink-0 shadow-[0_0_15px_rgba(168,85,247,0.2)]">
                        <GraduationCap className="w-6 h-6" />
                      </div>
                      <div>
                        <h3 className="text-xl sm:text-2xl font-bold text-white">
                          {edu.degree}
                        </h3>
                        <p className="text-sm font-semibold text-purple-300 mt-0.5">
                          {edu.institution}
                        </p>
                      </div>
                    </div>

                    <div className="flex flex-col sm:items-end gap-1 text-xs font-mono text-slate-400">
                      <span className="flex items-center gap-1.5 bg-slate-900/80 px-3 py-1 rounded-lg border border-slate-800">
                        <Calendar className="w-3.5 h-3.5 text-purple-400" />
                        {edu.period}
                      </span>
                      <span className="flex items-center gap-1.5">
                        <MapPin className="w-3.5 h-3.5 text-slate-500" />
                        {edu.location}
                      </span>
                    </div>
                  </div>

                  <div className="py-6 space-y-3">
                    <div className="text-xs font-mono text-slate-400 uppercase tracking-wider mb-2">
                      Academic Focus &amp; Highlights:
                    </div>
                    {edu.details.map((det, dIdx) => (
                      <div key={dIdx} className="flex items-start gap-3 text-xs sm:text-sm text-slate-300">
                        <div className="p-1 rounded-md bg-purple-500/10 text-purple-400 shrink-0 mt-0.5">
                          <CheckCircle2 className="w-3.5 h-3.5" />
                        </div>
                        <span className="leading-relaxed">{det}</span>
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
