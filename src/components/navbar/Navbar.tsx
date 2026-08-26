"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Terminal,
  Volume2,
  VolumeX,
  FileText,
  Menu,
  X,
  Sparkles,
  Layers,
  Briefcase,
  Cpu,
  Mail,
  User,
  Palette,
  Sun,
  Moon,
  ChevronDown,
} from "lucide-react";
import { usePortfolioTheme, ThemePreset } from "../ui/ThemeContext";
import { PORTFOLIO_DATA } from "@/data/portfolioData";
import { sounds } from "../ui/SoundEffects";

export default function Navbar() {
  const {
    mode,
    toggleMode,
    theme,
    setTheme,
    soundEnabled,
    toggleSound,
    setTerminalOpen,
    setResumeOpen,
  } = usePortfolioTheme();

  const [scrolled, setScrolled] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [themeDropdownOpen, setThemeDropdownOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("hero");

  useEffect(() => {
    const handleScroll = () => {
      const totalHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      if (totalHeight > 0) {
        setScrollProgress((window.scrollY / totalHeight) * 100);
      }
      setScrolled(window.scrollY > 30);

      const sections = [
        "hero",
        "recruiter-hub",
        "skills",
        "experience",
        "projects",
        "demos",
        "contact",
      ];
      const scrollPos = window.scrollY + 200;
      for (const id of sections) {
        const el = document.getElementById(id);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPos >= top && scrollPos < top + height) {
            setActiveSection(id);
          }
        }
      }
    };

    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setTerminalOpen(true);
      }
    };

    window.addEventListener("scroll", handleScroll);
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [setTerminalOpen]);

  const navLinks = [
    { label: "About", href: "#hero", id: "hero", icon: User },
    { label: "Hub", href: "#recruiter-hub", id: "recruiter-hub", icon: Sparkles },
    { label: "Skills", href: "#skills", id: "skills", icon: Cpu },
    { label: "Experience", href: "#experience", id: "experience", icon: Briefcase },
    { label: "Projects", href: "#projects", id: "projects", icon: Layers },
    { label: "Demos", href: "#demos", id: "demos", icon: Sparkles },
    { label: "Contact", href: "#contact", id: "contact", icon: Mail },
  ];

  const themes: { id: ThemePreset; name: string; color: string }[] = [
    { id: "nebula", name: "Nebula Violet", color: "#6366f1" },
    { id: "emerald", name: "Cyber Emerald", color: "#10b981" },
    { id: "cyan", name: "Electric Cyan", color: "#06b6d4" },
    { id: "sunset", name: "Sunset Coral", color: "#f97316" },
  ];

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
          scrolled
            ? "bg-white/90 dark:bg-slate-950/90 backdrop-blur-xl border-b border-slate-200 dark:border-slate-800/80 shadow-sm py-2.5"
            : "bg-transparent py-4"
        }`}
      >
        {/* Scroll Progress Bar */}
        <div className="absolute top-0 left-0 right-0 h-[2px] overflow-hidden">
          <motion.div
            className="h-full bg-gradient-to-r from-indigo-500 via-cyan-400 to-purple-500"
            style={{ width: `${scrollProgress}%` }}
          />
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between gap-4">

            {/* ── Logo ── */}
            <a
              href="#hero"
              onClick={() => sounds.playClick()}
              className="group flex items-center gap-2.5 shrink-0"
            >
              <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-indigo-600 to-cyan-500 flex items-center justify-center font-mono font-bold text-xs text-white shadow-sm group-hover:shadow-indigo-400/40 group-hover:scale-105 transition-all duration-200">
                RK<span className="text-cyan-200">/&gt;</span>
              </div>
              <span className="font-bold text-sm text-slate-900 dark:text-white group-hover:text-indigo-600 dark:group-hover:text-cyan-300 transition-colors">
                {PORTFOLIO_DATA.personal.name}
              </span>
              {/* Online dot */}
              <span className="hidden sm:flex items-center gap-1 px-2 py-0.5 rounded-full bg-emerald-50 dark:bg-emerald-500/10 border border-emerald-200 dark:border-emerald-500/30 text-[10px] font-semibold text-emerald-700 dark:text-emerald-400">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 dark:bg-emerald-400 animate-pulse" />
                Open to Work
              </span>
            </a>

            {/* ── Desktop Nav ── */}
            <nav className="hidden lg:flex items-center gap-0.5">
              {navLinks.map((link) => {
                const isActive = activeSection === link.id;
                return (
                  <a
                    key={link.id}
                    href={link.href}
                    onClick={() => sounds.playClick()}
                    onMouseEnter={() => sounds.playHover()}
                    className={`relative px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-all duration-150 ${
                      isActive
                        ? "text-indigo-700 dark:text-white bg-indigo-50 dark:bg-white/10"
                        : "text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-white/5"
                    }`}
                  >
                    {link.label}
                    {isActive && (
                      <motion.div
                        layoutId="navPill"
                        className="absolute bottom-0.5 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full bg-indigo-500 dark:bg-cyan-400"
                        transition={{ type: "spring", stiffness: 400, damping: 30 }}
                      />
                    )}
                  </a>
                );
              })}
            </nav>

            {/* ── Right Controls ── */}
            <div className="flex items-center gap-1.5 shrink-0">

              {/* CLI button */}
              <button
                onClick={() => { sounds.playClick(); setTerminalOpen(true); }}
                title="Open Terminal  (Ctrl+K)"
                className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-100 dark:bg-slate-800/80 hover:bg-slate-200 dark:hover:bg-slate-700 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 text-xs font-mono font-semibold transition-all cursor-pointer"
              >
                <Terminal className="w-3.5 h-3.5 text-indigo-600 dark:text-cyan-400" />
                CLI
              </button>

              {/* Divider */}
              <div className="hidden sm:block w-px h-5 bg-slate-200 dark:bg-slate-700 mx-0.5" />

              {/* Dark / Light */}
              <button
                onClick={toggleMode}
                title={mode === "dark" ? "Light Mode" : "Dark Mode"}
                className="p-2 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white transition-all cursor-pointer"
              >
                {mode === "dark" ? (
                  <Sun className="w-4 h-4 text-amber-400" />
                ) : (
                  <Moon className="w-4 h-4 text-indigo-600" />
                )}
              </button>

              {/* Sound */}
              <button
                onClick={toggleSound}
                title={soundEnabled ? "Mute" : "Enable Sound"}
                className="p-2 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white transition-all cursor-pointer"
              >
                {soundEnabled ? (
                  <Volume2 className="w-4 h-4 text-indigo-600 dark:text-cyan-400" />
                ) : (
                  <VolumeX className="w-4 h-4" />
                )}
              </button>

              {/* Theme Picker */}
              <div className="relative">
                <button
                  onClick={() => { sounds.playClick(); setThemeDropdownOpen(!themeDropdownOpen); }}
                  className="p-2 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white transition-all cursor-pointer"
                  title="Accent Color"
                >
                  <Palette className="w-4 h-4 text-purple-600 dark:text-purple-400" />
                </button>

                <AnimatePresence>
                  {themeDropdownOpen && (
                    <motion.div
                      initial={{ opacity: 0, y: 6, scale: 0.96 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: 6, scale: 0.96 }}
                      className="absolute right-0 mt-2 w-44 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 p-2 shadow-xl z-50 flex flex-col gap-1"
                    >
                      <p className="px-2 pt-1 pb-0.5 text-[10px] font-bold text-slate-400 uppercase tracking-widest">
                        Accent
                      </p>
                      {themes.map((t) => (
                        <button
                          key={t.id}
                          onClick={() => { setTheme(t.id); setThemeDropdownOpen(false); }}
                          className={`flex items-center gap-2.5 px-2.5 py-1.5 rounded-xl text-xs font-semibold transition-colors text-left cursor-pointer ${
                            theme === t.id
                              ? "bg-indigo-50 dark:bg-slate-800 text-indigo-700 dark:text-white"
                              : "text-slate-700 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800 hover:text-slate-900 dark:hover:text-white"
                          }`}
                        >
                          <span className="w-3 h-3 rounded-full" style={{ backgroundColor: t.color }} />
                          {t.name}
                        </button>
                      ))}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* Divider */}
              <div className="hidden sm:block w-px h-5 bg-slate-200 dark:bg-slate-700 mx-0.5" />

              {/* Resume CTA */}
              <button
                onClick={() => { sounds.playChime(); setResumeOpen(true); }}
                className="flex items-center gap-1.5 px-4 py-1.5 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold shadow-sm shadow-indigo-500/30 transition-all active:scale-95 cursor-pointer"
              >
                <FileText className="w-3.5 h-3.5" />
                Resume
              </button>

              {/* Mobile Hamburger */}
              <button
                onClick={() => { sounds.playClick(); setMobileMenuOpen(!mobileMenuOpen); }}
                className="lg:hidden p-2 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-300 transition-all"
                aria-label="Toggle menu"
              >
                {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* ── Mobile Drawer ── */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2 }}
            className="lg:hidden fixed top-[56px] left-0 right-0 z-30 bg-white dark:bg-slate-950 border-b border-slate-200 dark:border-slate-800 shadow-xl"
          >
            <div className="max-w-7xl mx-auto px-4 py-5 flex flex-col gap-1">
              {navLinks.map((link) => {
                const Icon = link.icon;
                const isActive = activeSection === link.id;
                return (
                  <a
                    key={link.id}
                    href={link.href}
                    onClick={() => { sounds.playClick(); setMobileMenuOpen(false); }}
                    className={`flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-semibold transition-all ${
                      isActive
                        ? "bg-indigo-50 dark:bg-indigo-500/10 text-indigo-700 dark:text-indigo-300"
                        : "text-slate-700 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-900 hover:text-slate-900 dark:hover:text-white"
                    }`}
                  >
                    <Icon className="w-4 h-4" />
                    {link.label}
                  </a>
                );
              })}

              {/* Mobile footer row */}
              <div className="pt-4 mt-2 border-t border-slate-100 dark:border-slate-800 flex items-center gap-2">
                <button
                  onClick={toggleMode}
                  className="flex items-center gap-1.5 px-3 py-2 rounded-xl bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-xs font-semibold text-slate-800 dark:text-slate-300 cursor-pointer"
                >
                  {mode === "dark" ? (
                    <Sun className="w-3.5 h-3.5 text-amber-400" />
                  ) : (
                    <Moon className="w-3.5 h-3.5 text-indigo-600" />
                  )}
                  {mode === "dark" ? "Light" : "Dark"}
                </button>

                <button
                  onClick={() => { setTerminalOpen(true); setMobileMenuOpen(false); }}
                  className="flex items-center gap-1.5 px-3 py-2 rounded-xl bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-xs font-mono font-semibold text-indigo-700 dark:text-cyan-300 cursor-pointer"
                >
                  <Terminal className="w-3.5 h-3.5" />
                  CLI
                </button>

                <button
                  onClick={() => { setResumeOpen(true); setMobileMenuOpen(false); }}
                  className="ml-auto flex items-center gap-1.5 px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold cursor-pointer"
                >
                  <FileText className="w-3.5 h-3.5" />
                  Resume
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
