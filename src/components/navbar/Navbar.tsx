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
} from "lucide-react";
import { usePortfolioTheme, ThemePreset } from "../ui/ThemeContext";
import { PORTFOLIO_DATA } from "@/data/portfolioData";
import { sounds } from "../ui/SoundEffects";

export default function Navbar() {
  const {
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
      const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
      if (totalHeight > 0) {
        setScrollProgress((window.scrollY / totalHeight) * 100);
      }
      setScrolled(window.scrollY > 30);

      // Section spy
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
    { label: "Recruiter Hub", href: "#recruiter-hub", id: "recruiter-hub", icon: Sparkles },
    { label: "Skills", href: "#skills", id: "skills", icon: Cpu },
    { label: "Experience", href: "#experience", id: "experience", icon: Briefcase },
    { label: "Projects", href: "#projects", id: "projects", icon: Layers },
    { label: "Live Demos", href: "#demos", id: "demos", icon: Sparkles },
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
            ? "bg-slate-950/80 backdrop-blur-xl border-b border-indigo-500/15 py-3 shadow-[0_4px_30px_rgba(0,0,0,0.5)]"
            : "bg-transparent py-5"
        }`}
      >
        {/* Top Scroll Progress Line */}
        <div className="absolute top-0 left-0 right-0 h-[2px] bg-slate-900 overflow-hidden">
          <motion.div
            className="h-full bg-gradient-to-r from-indigo-500 via-cyan-400 to-purple-500"
            style={{ width: `${scrollProgress}%` }}
          />
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          {/* Logo / Brand */}
          <a
            href="#hero"
            onClick={() => sounds.playClick()}
            className="group flex items-center gap-3 interactive"
          >
            <div className="relative flex items-center justify-center w-10 h-10 rounded-xl bg-gradient-to-br from-indigo-600 to-cyan-500 p-[1px] shadow-[0_0_15px_rgba(99,102,241,0.4)] group-hover:shadow-[0_0_22px_rgba(6,182,212,0.6)] transition-all duration-300">
              <div className="w-full h-full bg-slate-950 rounded-[11px] flex items-center justify-center font-mono font-bold text-sm tracking-wider text-cyan-300">
                RK<span className="text-indigo-400">/&gt;</span>
              </div>
            </div>
            <div className="flex flex-col">
              <span className="font-bold text-sm sm:text-base text-slate-100 group-hover:text-cyan-300 transition-colors">
                {PORTFOLIO_DATA.personal.name}
              </span>
              <span className="text-[11px] text-slate-400 font-mono flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse shadow-[0_0_6px_#34d399]" />
                React / TypeScript
              </span>
            </div>
          </a>

          {/* Desktop Nav Links */}
          <nav className="hidden lg:flex items-center gap-1 bg-slate-900/60 backdrop-blur-md px-3 py-1.5 rounded-full border border-slate-800/80 shadow-inner">
            {navLinks.map((link) => {
              const Icon = link.icon;
              const isActive = activeSection === link.id;
              return (
                <a
                  key={link.id}
                  href={link.href}
                  onClick={() => sounds.playClick()}
                  onMouseEnter={() => sounds.playHover()}
                  className={`relative px-3.5 py-1.5 rounded-full text-xs font-medium transition-all duration-200 flex items-center gap-1.5 ${
                    isActive
                      ? "text-white bg-indigo-600/30 border border-indigo-400/40 shadow-[0_0_12px_rgba(99,102,241,0.3)]"
                      : "text-slate-400 hover:text-slate-200 hover:bg-slate-800/40"
                  }`}
                >
                  <Icon className={`w-3.5 h-3.5 ${isActive ? "text-cyan-400" : "text-slate-500"}`} />
                  {link.label}
                  {isActive && (
                    <motion.div
                      layoutId="activeNavIndicator"
                      className="absolute inset-0 rounded-full border border-indigo-400/30 -z-10"
                      transition={{ type: "spring", stiffness: 380, damping: 30 }}
                    />
                  )}
                </a>
              );
            })}
          </nav>

          {/* Action Icons & Controls */}
          <div className="flex items-center gap-2">
            {/* Terminal Trigger */}
            <button
              onClick={() => {
                sounds.playClick();
                setTerminalOpen(true);
              }}
              title="Open Interactive Terminal (Ctrl + K)"
              className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-900/80 hover:bg-slate-800 border border-slate-800 text-slate-300 hover:text-cyan-300 font-mono text-xs transition-all shadow-sm group cursor-pointer"
            >
              <Terminal className="w-3.5 h-3.5 text-cyan-400 group-hover:animate-pulse" />
              <span>CLI</span>
              <kbd className="hidden md:inline-block px-1.5 py-0.5 text-[10px] bg-slate-950/80 border border-slate-700/60 rounded text-slate-400">
                ⌘K
              </kbd>
            </button>

            {/* Sound Toggle */}
            <button
              onClick={toggleSound}
              title={soundEnabled ? "Mute audio synthesizer" : "Enable procedural Web Audio feedback"}
              className={`p-2 rounded-lg border text-xs transition-all cursor-pointer ${
                soundEnabled
                  ? "bg-indigo-950/60 border-indigo-500/50 text-indigo-300 shadow-[0_0_10px_rgba(99,102,241,0.25)]"
                  : "bg-slate-900/60 border-slate-800 text-slate-500 hover:text-slate-300"
              }`}
            >
              {soundEnabled ? <Volume2 className="w-4 h-4 text-cyan-400" /> : <VolumeX className="w-4 h-4" />}
            </button>

            {/* Theme Picker Dropdown */}
            <div className="relative">
              <button
                onClick={() => {
                  sounds.playClick();
                  setThemeDropdownOpen(!themeDropdownOpen);
                }}
                title="Change Color Theme Accent"
                className="p-2 rounded-lg bg-slate-900/60 hover:bg-slate-800/80 border border-slate-800 text-slate-300 hover:text-white transition-all cursor-pointer"
              >
                <Palette className="w-4 h-4 text-purple-400" />
              </button>

              <AnimatePresence>
                {themeDropdownOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 8, scale: 0.95 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 8, scale: 0.95 }}
                    className="absolute right-0 mt-2 w-44 rounded-xl bg-slate-900/95 backdrop-blur-xl border border-slate-700/80 p-2 shadow-2xl z-50 flex flex-col gap-1"
                  >
                    <div className="px-2 py-1 text-[11px] font-semibold text-slate-400 uppercase tracking-wider">
                      Accent Theme
                    </div>
                    {themes.map((t) => (
                      <button
                        key={t.id}
                        onClick={() => {
                          setTheme(t.id);
                          setThemeDropdownOpen(false);
                        }}
                        className={`flex items-center gap-2.5 px-2.5 py-1.5 rounded-lg text-xs transition-colors text-left cursor-pointer ${
                          theme === t.id
                            ? "bg-slate-800 text-white font-medium border border-slate-700"
                            : "text-slate-400 hover:bg-slate-800/50 hover:text-slate-200"
                        }`}
                      >
                        <span
                          className="w-3 h-3 rounded-full shadow-sm"
                          style={{ backgroundColor: t.color }}
                        />
                        {t.name}
                      </button>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Resume Button */}
            <button
              onClick={() => {
                sounds.playChime();
                setResumeOpen(true);
              }}
              className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-gradient-to-r from-indigo-600 to-indigo-500 hover:from-indigo-500 hover:to-indigo-400 text-white text-xs font-semibold shadow-[0_0_15px_rgba(99,102,241,0.35)] hover:shadow-[0_0_20px_rgba(99,102,241,0.5)] border border-indigo-400/30 transition-all active:scale-95 cursor-pointer"
            >
              <FileText className="w-3.5 h-3.5" />
              <span>Resume</span>
            </button>

            {/* Mobile Hamburger Toggle */}
            <button
              onClick={() => {
                sounds.playClick();
                setMobileMenuOpen(!mobileMenuOpen);
              }}
              className="lg:hidden p-2 rounded-lg bg-slate-900 border border-slate-800 text-slate-300 hover:text-white"
              aria-label="Toggle Navigation Menu"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Drawer Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden fixed top-[60px] left-0 right-0 z-30 bg-slate-950/95 backdrop-blur-2xl border-b border-slate-800 shadow-2xl px-6 py-6 overflow-hidden"
          >
            <div className="flex flex-col gap-3">
              {navLinks.map((link) => {
                const Icon = link.icon;
                const isActive = activeSection === link.id;
                return (
                  <a
                    key={link.id}
                    href={link.href}
                    onClick={() => {
                      sounds.playClick();
                      setMobileMenuOpen(false);
                    }}
                    className={`flex items-center gap-3 px-4 py-2.5 rounded-xl text-sm font-medium transition-all ${
                      isActive
                        ? "bg-indigo-600/20 text-indigo-300 border border-indigo-500/30"
                        : "text-slate-400 hover:bg-slate-900 hover:text-slate-200"
                    }`}
                  >
                    <Icon className="w-4 h-4 text-cyan-400" />
                    {link.label}
                  </a>
                );
              })}

              <div className="pt-4 border-t border-slate-800/80 flex items-center justify-between gap-2">
                <button
                  onClick={() => {
                    setTerminalOpen(true);
                    setMobileMenuOpen(false);
                  }}
                  className="flex items-center gap-1.5 px-3 py-2 rounded-xl bg-slate-900 border border-slate-800 text-xs font-mono text-cyan-300"
                >
                  <Terminal className="w-3.5 h-3.5" />
                  CLI
                </button>

                <button
                  onClick={() => {
                    setResumeOpen(true);
                    setMobileMenuOpen(false);
                  }}
                  className="flex items-center gap-1.5 px-3 py-2 rounded-xl bg-indigo-600 text-white text-xs font-semibold"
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
