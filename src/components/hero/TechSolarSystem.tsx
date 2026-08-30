"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  Code2,
  Cpu,
  Layers,
  Sparkles,
  Zap,
  ShieldCheck,
  Activity,
  Bot,
  Server,
  Database,
} from "lucide-react";
import { sounds } from "../ui/SoundEffects";

export default function TechSolarSystem() {
  const [hoveredNode, setHoveredNode] = useState<string | null>(null);

  const orbitNodes = [
    { name: "React.js", icon: Code2, color: "text-cyan-600 dark:text-cyan-400", border: "border-cyan-500/40", angle: 0, radius: 125 },
    { name: "TypeScript", icon: Cpu, color: "text-indigo-600 dark:text-indigo-400", border: "border-indigo-500/40", angle: 45, radius: 135 },
    { name: "Python / FastAPI", icon: Server, color: "text-emerald-600 dark:text-emerald-400", border: "border-emerald-500/40", angle: 90, radius: 130 },
    { name: "Django & REST", icon: Layers, color: "text-teal-600 dark:text-teal-400", border: "border-teal-500/40", angle: 135, radius: 140 },
    { name: "RAG & GenAI", icon: Bot, color: "text-purple-600 dark:text-purple-400", border: "border-purple-500/40", angle: 180, radius: 125 },
    { name: "PostgreSQL & SQL", icon: Database, color: "text-blue-600 dark:text-blue-400", border: "border-blue-500/40", angle: 225, radius: 135 },
    { name: "Docker & Azure", icon: Zap, color: "text-sky-600 dark:text-sky-400", border: "border-sky-500/40", angle: 270, radius: 130 },
    { name: "RBAC & Auth", icon: ShieldCheck, color: "text-rose-600 dark:text-rose-400", border: "border-rose-500/40", angle: 315, radius: 135 },
  ];

  return (
    <div className="w-full flex items-center justify-center overflow-visible py-4">
      <div className="relative w-[300px] h-[300px] sm:w-[380px] sm:h-[380px] md:w-[420px] md:h-[420px] flex items-center justify-center select-none scale-[0.82] xs:scale-90 sm:scale-100 transition-transform">
        {/* Outer subtle orbital rings */}
        <div className="absolute w-[240px] h-[240px] sm:w-[300px] sm:h-[300px] md:w-[320px] md:h-[320px] rounded-full border border-indigo-400/25 dark:border-indigo-500/20 animate-[spin_50s_linear_infinite]" />
        <div className="absolute w-[180px] h-[180px] sm:w-[220px] sm:h-[220px] md:w-[240px] md:h-[240px] rounded-full border border-cyan-400/25 dark:border-cyan-500/20 animate-[spin_35s_linear_infinite_reverse]" />
        <div className="absolute w-[120px] h-[120px] sm:w-[150px] sm:h-[150px] md:w-[160px] md:h-[160px] rounded-full border border-purple-400/30 dark:border-purple-500/25 animate-pulse" />

        {/* Central Core Holographic Reactor */}
        <div className="relative z-10 w-20 h-20 sm:w-26 sm:h-26 md:w-28 md:h-28 rounded-3xl bg-gradient-to-tr from-indigo-600 via-cyan-500 to-purple-600 p-[2px] shadow-[0_0_35px_rgba(99,102,241,0.5)] cursor-pointer group transition-transform hover:scale-105">
          <div className="w-full h-full bg-white/95 dark:bg-slate-950/95 rounded-[22px] backdrop-blur-xl flex flex-col items-center justify-center p-2 text-center shadow-inner">
            <Sparkles className="w-5 h-5 sm:w-6 sm:h-6 text-indigo-600 dark:text-cyan-400 group-hover:scale-125 transition-transform" />
            <span className="text-[10px] sm:text-[11px] font-mono font-bold text-slate-900 dark:text-white mt-1">
              Full Stack Core
            </span>
            <span className="text-[8px] sm:text-[9px] font-mono text-indigo-600 dark:text-cyan-400 font-semibold">
              3 Yrs Prod
            </span>
          </div>
        </div>

        {/* Orbiting Nodes */}
        <motion.div
          animate={{ rotate: hoveredNode ? 0 : 360 }}
          transition={{
            rotate: { duration: 40, repeat: hoveredNode ? 0 : Infinity, ease: "linear" },
          }}
          className="absolute inset-0 flex items-center justify-center pointer-events-none"
        >
          {orbitNodes.map((node, idx) => {
            const rad = (node.angle * Math.PI) / 180;
            const x = Math.cos(rad) * node.radius;
            const y = Math.sin(rad) * node.radius;
            const Icon = node.icon;

            return (
              <div
                key={idx}
                style={{
                  position: "absolute",
                  transform: `translate(${x}px, ${y}px)`,
                }}
                className="pointer-events-auto"
              >
                {/* Node Badge */}
                <div
                  onMouseEnter={() => {
                    sounds.playHover();
                    setHoveredNode(node.name);
                  }}
                  onMouseLeave={() => setHoveredNode(null)}
                  className={`flex items-center gap-1.5 px-2.5 sm:px-3 py-1 sm:py-1.5 rounded-full bg-white/90 dark:bg-slate-950/90 border ${node.border} shadow-md dark:shadow-lg backdrop-blur-md cursor-pointer transition-all hover:scale-115 hover:border-indigo-500 dark:hover:border-cyan-400`}
                >
                  <Icon className={`w-3 h-3 sm:w-3.5 sm:h-3.5 ${node.color}`} />
                  <span className="text-[9px] sm:text-[10px] font-mono font-semibold text-slate-800 dark:text-slate-200 whitespace-nowrap">
                    {node.name}
                  </span>
                </div>
              </div>
            );
          })}
        </motion.div>

        {/* Hover Information Tooltip */}
        {hoveredNode && (
          <div className="absolute -bottom-4 sm:-bottom-6 px-3 py-1 rounded-full bg-white dark:bg-indigo-950/90 border border-indigo-300 dark:border-indigo-500/40 text-[10px] sm:text-[11px] font-mono text-indigo-700 dark:text-cyan-300 shadow-xl backdrop-blur-md z-20 whitespace-nowrap">
            Specialized in: <strong className="text-slate-900 dark:text-white">{hoveredNode}</strong>
          </div>
        )}
      </div>
    </div>
  );
}
