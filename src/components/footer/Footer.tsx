"use client";

import React from "react";
import { Terminal, FileText, ArrowUp, Mail } from "lucide-react";
import { LinkedinIcon } from "../ui/Icons";
import { PORTFOLIO_DATA } from "@/data/portfolioData";
import { usePortfolioTheme } from "../ui/ThemeContext";
import { sounds } from "../ui/SoundEffects";

export default function Footer() {
  const { setTerminalOpen, setResumeOpen } = usePortfolioTheme();

  const scrollToTop = () => {
    sounds.playClick();
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="relative border-t border-slate-200 dark:border-slate-800/80 bg-white/80 dark:bg-slate-950/80 backdrop-blur-xl text-slate-500 dark:text-slate-400 text-xs py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
        {/* Brand & Tagline */}
        <div className="flex flex-col items-center md:items-start gap-1 text-center md:text-left">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-indigo-600 to-cyan-500 p-[1px] flex items-center justify-center">
              <div className="w-full h-full bg-slate-900 dark:bg-slate-950 rounded-[11px] flex items-center justify-center font-mono font-bold text-xs text-cyan-300">
                RK
              </div>
            </div>
            <span className="font-bold text-slate-900 dark:text-slate-200 text-sm">{PORTFOLIO_DATA.personal.name}</span>
          </div>
          <p className="text-slate-500 dark:text-slate-400 text-[11px]">
            Full Stack Developer – React.js | TypeScript | Python | FastAPI | Django
          </p>
        </div>

        {/* Action Shortcuts */}
        <div className="flex flex-wrap items-center justify-center gap-3">
          <button
            onClick={() => {
              sounds.playClick();
              setTerminalOpen(true);
            }}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300 hover:text-indigo-600 dark:hover:text-cyan-300 font-mono text-xs transition-colors cursor-pointer"
          >
            <Terminal className="w-3.5 h-3.5 text-indigo-600 dark:text-cyan-400" />
            CLI Terminal
          </button>

          <button
            onClick={() => {
              sounds.playChime();
              setResumeOpen(true);
            }}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-indigo-50 dark:bg-indigo-600/20 border border-indigo-200 dark:border-indigo-500/30 text-indigo-700 dark:text-indigo-300 hover:text-indigo-900 dark:hover:text-white text-xs transition-colors cursor-pointer"
          >
            <FileText className="w-3.5 h-3.5" />
            ATS Resume
          </button>

          <a
            href={PORTFOLIO_DATA.personal.linkedin}
            target="_blank"
            rel="noreferrer"
            className="p-2 rounded-xl bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-400 hover:text-indigo-600 dark:hover:text-cyan-300 transition-colors"
          >
            <LinkedinIcon className="w-4 h-4" />
          </a>

          <a
            href={`mailto:${PORTFOLIO_DATA.personal.email}`}
            className="p-2 rounded-xl bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-400 hover:text-indigo-600 dark:hover:text-cyan-300 transition-colors"
          >
            <Mail className="w-4 h-4" />
          </a>
        </div>

        {/* Back to top */}
        <button
          onClick={scrollToTop}
          className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white transition-colors cursor-pointer"
        >
          <span>Back to top</span>
          <ArrowUp className="w-3.5 h-3.5 text-indigo-600 dark:text-cyan-400" />
        </button>
      </div>

      {/* Subfooter */}
      <div className="max-w-7xl mx-auto mt-8 pt-6 border-t border-slate-200 dark:border-slate-900 flex flex-col sm:flex-row items-center justify-between gap-3 text-[11px] text-slate-500 dark:text-slate-400 text-center">
        <div>
          © {new Date().getFullYear()} {PORTFOLIO_DATA.personal.name}. Bangalore, India.
        </div>
        <div className="flex items-center gap-1 text-slate-500 dark:text-slate-400">
          <span>Powered by Next.js App Router, Tailwind CSS &amp; Framer Motion</span>
        </div>
      </div>
    </footer>
  );
}
