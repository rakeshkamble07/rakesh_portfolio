"use client";

import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import {
  Sparkles,
  ArrowRight,
  Terminal,
  FileDown,
  ShieldCheck,
  Zap,
  Bot,
  Activity,
  Layers,
  MapPin,
  Mail,
  Phone,
} from "lucide-react";
import { LinkedinIcon } from "../ui/Icons";
import { PORTFOLIO_DATA } from "@/data/portfolioData";
import MagneticButton from "../ui/MagneticButton";
import { usePortfolioTheme } from "../ui/ThemeContext";
import TechSolarSystem from "./TechSolarSystem";
import AnimatedCounter from "../ui/AnimatedCounter";

export default function HeroSection() {
  const { setTerminalOpen, setResumeOpen } = usePortfolioTheme();

  const dynamicRoles = [
    "Frontend Developer",
    "React.js & TypeScript Specialist",
    "AI Streaming UI Architect",
    "Enterprise RBAC Engineer",
    "Next.js & Performance Optimizer",
  ];

  const [roleIndex, setRoleIndex] = useState(0);
  const [displayText, setDisplayText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);
  const [typingSpeed, setTypingSpeed] = useState(90);

  useEffect(() => {
    const currentFull = dynamicRoles[roleIndex];

    const timer = setTimeout(() => {
      if (!isDeleting) {
        setDisplayText(currentFull.substring(0, displayText.length + 1));
        if (displayText.length + 1 === currentFull.length) {
          // Pause at end
          setTypingSpeed(2000);
          setIsDeleting(true);
        } else {
          setTypingSpeed(80);
        }
      } else {
        setDisplayText(currentFull.substring(0, displayText.length - 1));
        if (displayText.length === 0) {
          setIsDeleting(false);
          setRoleIndex((prev) => (prev + 1) % dynamicRoles.length);
          setTypingSpeed(350);
        } else {
          setTypingSpeed(45);
        }
      }
    }, typingSpeed);

    return () => clearTimeout(timer);
  }, [displayText, isDeleting, roleIndex, typingSpeed]);

  return (
    <section
      id="hero"
      className="relative min-h-screen pt-28 pb-20 flex flex-col justify-center items-center px-4 sm:px-6 lg:px-8 overflow-hidden"
    >
      {/* Ambient glowing radial orbs */}
      <div className="ambient-glow w-[550px] h-[550px] bg-indigo-600 top-1/4 -left-32" />
      <div className="ambient-glow w-[480px] h-[480px] bg-cyan-600 top-1/3 -right-24" />
      <div className="ambient-glow w-[400px] h-[400px] bg-purple-600 bottom-10 left-1/3" />

      {/* Grid Pattern */}
      <div className="absolute inset-0 bg-grid-pattern opacity-40 pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto w-full">
        {/* Availability Badge */}
        <div className="flex justify-center mb-6">
          <motion.div
            initial={{ opacity: 0, y: -15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-slate-900/90 border border-indigo-500/30 text-xs font-mono text-indigo-300 shadow-[0_0_20px_rgba(99,102,241,0.25)] backdrop-blur-md"
          >
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
            </span>
            <span>{PORTFOLIO_DATA.personal.status}</span>
            <span className="text-slate-500">•</span>
            <span className="flex items-center gap-1 text-slate-400">
              <MapPin className="w-3 h-3 text-cyan-400" /> Bangalore, India
            </span>
          </motion.div>
        </div>

        {/* Hero 2-Column Showcase */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center text-center lg:text-left mb-12">
          {/* Left Column: Headline & Intro */}
          <div className="lg:col-span-7 flex flex-col items-center lg:items-start">
            <motion.h1
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="text-4xl sm:text-6xl md:text-7xl font-extrabold tracking-tight text-white"
            >
              Hi, I&apos;m{" "}
              <span className="text-gradient bg-clip-text text-transparent">
                {PORTFOLIO_DATA.personal.name}
              </span>
            </motion.h1>

            {/* Dynamic Typing Title */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="h-12 sm:h-16 flex items-center justify-center lg:justify-start my-2"
            >
              <span className="text-xl sm:text-3xl md:text-4xl font-semibold font-mono text-cyan-300">
                {displayText}
                <span className="inline-block w-2.5 h-6 sm:h-8 ml-1 bg-indigo-400 animate-pulse align-middle" />
              </span>
            </motion.div>

            {/* Bio */}
            <motion.p
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="text-slate-300 text-sm sm:text-base max-w-2xl leading-relaxed mt-2 mb-8"
            >
              {PORTFOLIO_DATA.personal.bio}
            </motion.p>

            {/* Action Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="flex flex-wrap items-center justify-center lg:justify-start gap-4 mb-8"
            >
              <MagneticButton
                variant="primary"
                onClick={() => {
                  const el = document.getElementById("demos");
                  if (el) el.scrollIntoView({ behavior: "smooth" });
                }}
                className="text-sm sm:text-base px-6 py-3 shadow-[0_0_25px_rgba(99,102,241,0.5)]"
              >
                <Sparkles className="w-4 h-4 mr-2 text-cyan-300" />
                Explore Live Demos
                <ArrowRight className="w-4 h-4 ml-2" />
              </MagneticButton>

              <MagneticButton
                variant="secondary"
                onClick={() => {
                  setResumeOpen(true);
                }}
                className="text-sm sm:text-base px-6 py-3"
              >
                <FileDown className="w-4 h-4 mr-2 text-indigo-400" />
                View ATS Resume
              </MagneticButton>

              <MagneticButton
                variant="outline"
                onClick={() => {
                  setTerminalOpen(true);
                }}
                className="text-sm sm:text-base px-5 py-3 font-mono"
              >
                <Terminal className="w-4 h-4 mr-2 text-cyan-400" />
                &gt;_ CLI Mode
              </MagneticButton>
            </motion.div>

            {/* Quick Contact Line */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.5 }}
              className="flex flex-wrap items-center justify-center lg:justify-start gap-4 text-xs font-mono text-slate-400"
            >
              <a
                href={`mailto:${PORTFOLIO_DATA.personal.email}`}
                className="flex items-center gap-1.5 hover:text-cyan-300 transition-colors"
              >
                <Mail className="w-3.5 h-3.5 text-indigo-400" />
                {PORTFOLIO_DATA.personal.email}
              </a>
              <span className="text-slate-700 hidden sm:inline">•</span>
              <a
                href={PORTFOLIO_DATA.personal.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1.5 hover:text-cyan-300 transition-colors"
              >
                <LinkedinIcon className="w-3.5 h-3.5 text-indigo-400" />
                LinkedIn Profile
              </a>
              <span className="text-slate-700 hidden sm:inline">•</span>
              <span className="flex items-center gap-1.5 text-slate-400">
                <Phone className="w-3.5 h-3.5 text-indigo-400" />
                {PORTFOLIO_DATA.personal.phone}
              </span>
            </motion.div>
          </div>

          {/* Right Column: 3D Holographic Tech Solar System */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="lg:col-span-5 flex items-center justify-center"
          >
            <TechSolarSystem />
          </motion.div>
        </div>

        {/* Key Highlight Stats Grid (Clean, Crisp, Solid Numbers) */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="w-full grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 sm:gap-4 text-left"
        >
          {PORTFOLIO_DATA.stats.map((stat, idx) => (
            <div
              key={idx}
              className="glass-panel p-3.5 sm:p-4 rounded-2xl flex flex-col justify-between border border-slate-800/80 hover:border-indigo-500/40 transition-all hover:-translate-y-0.5"
            >
              <div className="text-2xl sm:text-3xl font-extrabold text-transparent bg-clip-text bg-gradient-to-br from-white via-slate-100 to-indigo-300 font-mono">
                <AnimatedCounter value={stat.value} duration={1400} />
              </div>
              <div className="mt-1">
                <div className="text-xs font-semibold text-slate-200">{stat.label}</div>
                <div className="text-[10px] text-slate-400 font-mono mt-0.5 truncate">
                  {stat.sub}
                </div>
              </div>
            </div>
          ))}
        </motion.div>
      </div>

      {/* Floating feature pills */}
      <div className="w-full max-w-5xl mt-12 flex flex-wrap items-center justify-center gap-2.5 z-10">
        {[
          { label: "Token-by-Token Streaming", icon: Bot, color: "text-cyan-400" },
          { label: "Fine-Grained RBAC & Dynamic UI", icon: ShieldCheck, color: "text-indigo-400" },
          { label: "2GB Chunked Resumable Uploads", icon: Zap, color: "text-amber-400" },
          { label: "Redux Toolkit & RTK Query", icon: Activity, color: "text-purple-400" },
          { label: "WCAG 2.1 AA Compliant Systems", icon: Layers, color: "text-emerald-400" },
        ].map((item, idx) => {
          const Icon = item.icon;
          return (
            <div
              key={idx}
              className="glass-pill px-3.5 py-1.5 rounded-full text-xs font-medium text-slate-300 flex items-center gap-2 border border-slate-800 hover:border-slate-700 transition-colors"
            >
              <Icon className={`w-3.5 h-3.5 ${item.color}`} />
              <span>{item.label}</span>
            </div>
          );
        })}
      </div>
    </section>
  );
}
