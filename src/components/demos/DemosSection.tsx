"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { Sparkles, Bot, ShieldCheck } from "lucide-react";
import AiStreamingDemo from "./AiStreamingDemo";
import RbacSimulatorDemo from "./RbacSimulatorDemo";
import { sounds } from "../ui/SoundEffects";

export default function DemosSection() {
  const [activeDemo, setActiveDemo] = useState<"ai-stream" | "rbac-sim">("ai-stream");

  return (
    <section id="demos" className="relative py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      {/* Header */}
      <div className="text-center max-w-3xl mx-auto mb-14">
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-indigo-50 dark:bg-cyan-500/10 border border-indigo-200 dark:border-cyan-500/30 text-indigo-700 dark:text-cyan-400 text-xs font-mono mb-4"
        >
          <Sparkles className="w-3.5 h-3.5" />
          <span>Interactive Live Simulators</span>
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-3xl sm:text-5xl font-extrabold text-slate-900 dark:text-white tracking-tight"
        >
          Experience the <span className="text-gradient">Architectures Live</span>
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-slate-600 dark:text-slate-400 text-sm sm:text-base mt-4"
        >
          Test real-time token streaming with live telemetry metrics and experience the enterprise role-based authorization simulator.
        </motion.p>
      </div>

      {/* Demo Switcher Tabs */}
      <div className="flex flex-col sm:flex-row items-center justify-center gap-3 mb-10">
        <button
          onClick={() => {
            sounds.playClick();
            setActiveDemo("ai-stream");
          }}
          className={`w-full sm:w-auto flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
            activeDemo === "ai-stream"
              ? "bg-gradient-to-r from-indigo-600 to-cyan-600 text-white shadow-md dark:shadow-[0_0_20px_rgba(6,182,212,0.4)] border border-cyan-400/40"
              : "bg-white dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 hover:text-slate-900 dark:hover:text-slate-200 shadow-sm"
          }`}
        >
          <Bot className="w-4 h-4 text-indigo-600 dark:text-cyan-300" />
          <span>1. AI Chat Token Streaming</span>
        </button>

        <button
          onClick={() => {
            sounds.playClick();
            setActiveDemo("rbac-sim");
          }}
          className={`w-full sm:w-auto flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
            activeDemo === "rbac-sim"
              ? "bg-gradient-to-r from-purple-600 to-indigo-600 text-white shadow-md dark:shadow-[0_0_20px_rgba(168,85,247,0.4)] border border-purple-400/40"
              : "bg-white dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 hover:text-slate-900 dark:hover:text-slate-200 shadow-sm"
          }`}
        >
          <ShieldCheck className="w-4 h-4 text-purple-600 dark:text-purple-300" />
          <span>2. Enterprise RBAC &amp; 2GB Upload</span>
        </button>
      </div>

      {/* Active Demo Container */}
      <div className="w-full">
        {activeDemo === "ai-stream" ? <AiStreamingDemo /> : <RbacSimulatorDemo />}
      </div>
    </section>
  );
}
