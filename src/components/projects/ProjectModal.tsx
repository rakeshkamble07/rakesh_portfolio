"use client";

import React from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  X,
  Sparkles,
  Zap,
  CheckCircle2,
  Cpu,
  ArrowRight,
} from "lucide-react";
import { usePortfolioTheme } from "../ui/ThemeContext";
import { PORTFOLIO_DATA } from "@/data/portfolioData";
import { sounds } from "../ui/SoundEffects";

export default function ProjectModal() {
  const { activeProjectModalId, setActiveProjectModalId } = usePortfolioTheme();

  const project = PORTFOLIO_DATA.projects.find((p) => p.id === activeProjectModalId);

  if (!project) return null;

  const handleClose = () => {
    sounds.playClick();
    setActiveProjectModalId(null);
  };

  const handleJumpToDemo = () => {
    handleClose();
    const el = document.getElementById("demos");
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <AnimatePresence>
      {activeProjectModalId && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/70 backdrop-blur-md">
          <motion.div
            initial={{ opacity: 0, scale: 0.93, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.93, y: 20 }}
            className="w-full max-w-3xl bg-white dark:bg-slate-950 border border-slate-200 dark:border-indigo-500/40 rounded-3xl p-6 sm:p-8 shadow-2xl max-h-[90vh] overflow-y-auto relative"
          >
            {/* Close Button */}
            <button
              onClick={handleClose}
              className="absolute top-6 right-6 p-2 rounded-xl bg-slate-100 dark:bg-slate-900 text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white hover:bg-slate-200 dark:hover:bg-slate-800 transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Header */}
            <div className="pr-12">
              <span className="px-3 py-1 rounded-full text-xs font-mono bg-indigo-50 dark:bg-indigo-500/10 text-indigo-700 dark:text-indigo-400 border border-indigo-200 dark:border-indigo-500/30">
                {project.category}
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white mt-3">
                {project.title}
              </h2>
              <p className="text-sm text-indigo-600 dark:text-cyan-300 font-medium mt-1">{project.tagline}</p>
            </div>

            {/* Impact Metrics Banner */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 my-6">
              {project.impactMetrics.map((m, idx) => (
                <div
                  key={idx}
                  className="bg-slate-50 dark:bg-slate-900/80 p-3.5 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm min-w-0 overflow-hidden flex flex-col justify-center text-center"
                  title={`${m.label}: ${m.value}`}
                >
                  <div className="text-base sm:text-lg font-bold font-mono text-indigo-600 dark:text-cyan-300 truncate leading-snug">{m.value}</div>
                  <div className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5 truncate font-medium">{m.label}</div>
                </div>
              ))}
            </div>

            {/* Project Overview */}
            <div className="space-y-4 text-sm text-slate-700 dark:text-slate-300 leading-relaxed border-t border-slate-200 dark:border-slate-800/80 pt-4">
              <h3 className="text-sm font-mono uppercase tracking-wider text-slate-500 dark:text-slate-400 font-bold">
                Project Overview
              </h3>
              <p>{project.summary}</p>
            </div>

            {/* Architecture Highlights */}
            {project.architectureHighlights.length > 0 && (
              <div className="space-y-3 mt-6 border-t border-slate-200 dark:border-slate-800/80 pt-4">
                <h3 className="text-sm font-mono uppercase tracking-wider text-slate-500 dark:text-slate-400 font-bold flex items-center gap-2">
                  <Cpu className="w-4 h-4 text-indigo-600 dark:text-indigo-400" />
                  Key Architectural Patterns
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {project.architectureHighlights.map((arch, idx) => (
                    <div key={idx} className="bg-slate-50 dark:bg-slate-900/60 p-3.5 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm">
                      <div className="text-xs font-bold text-indigo-700 dark:text-indigo-300 flex items-center gap-1.5">
                        <Zap className="w-3.5 h-3.5 text-indigo-600 dark:text-cyan-400" />
                        {arch.title}
                      </div>
                      <div className="text-xs text-slate-600 dark:text-slate-400 mt-1 leading-relaxed">{arch.desc}</div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Production Accomplishments */}
            <div className="space-y-3 mt-6 border-t border-slate-200 dark:border-slate-800/80 pt-4">
              <h3 className="text-sm font-mono uppercase tracking-wider text-slate-500 dark:text-slate-400 font-bold">
                Engineering Accomplishments
              </h3>
              <div className="space-y-2">
                {project.bulletPoints.map((bp, idx) => (
                  <div key={idx} className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-700 dark:text-slate-300">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
                    <span>{bp}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Tech Stack */}
            <div className="mt-6 border-t border-slate-200 dark:border-slate-800/80 pt-4">
              <h3 className="text-xs font-mono uppercase tracking-wider text-slate-500 dark:text-slate-400 font-bold mb-2">
                Technologies &amp; Libraries
              </h3>
              <div className="flex flex-wrap gap-2">
                {project.techStack.map((t, idx) => (
                  <span
                    key={idx}
                    className="px-3 py-1 rounded-xl text-xs font-mono bg-slate-100 dark:bg-slate-900 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-800"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>

            {/* Footer Action */}
            <div className="mt-8 pt-4 border-t border-slate-200 dark:border-slate-800 flex items-center justify-between">
              <button
                onClick={handleClose}
                className="px-4 py-2 rounded-xl bg-slate-100 dark:bg-slate-900 hover:bg-slate-200 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-300 text-xs font-semibold transition-colors cursor-pointer"
              >
                Close
              </button>

              {project.demoType && (
                <button
                  onClick={handleJumpToDemo}
                  className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-indigo-600 to-cyan-600 hover:from-indigo-500 hover:to-cyan-500 text-white text-xs font-semibold flex items-center gap-2 shadow-md transition-all cursor-pointer"
                >
                  <Sparkles className="w-4 h-4" />
                  <span>Launch Live Interactive Simulator</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              )}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
