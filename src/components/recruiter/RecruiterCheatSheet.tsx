"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  Briefcase,
  Sparkles,
  Mail,
  Phone,
  FileDown,
  Calendar,
  CheckCircle2,
  MapPin,
  Clock,
  Send,
  Zap,
  ShieldCheck,
  Building,
  GraduationCap,
} from "lucide-react";
import { LinkedinIcon } from "../ui/Icons";
import { PORTFOLIO_DATA } from "@/data/portfolioData";
import { usePortfolioTheme } from "../ui/ThemeContext";
import { sounds } from "../ui/SoundEffects";
import SpotlightCard from "../ui/SpotlightCard";

export default function RecruiterCheatSheet() {
  const { setResumeOpen } = usePortfolioTheme();
  const [copiedPhone, setCopiedPhone] = useState(false);

  const handleCopyPhone = () => {
    navigator.clipboard.writeText(PORTFOLIO_DATA.personal.phone);
    setCopiedPhone(true);
    sounds.playChime();
    setTimeout(() => setCopiedPhone(false), 2000);
  };

  const emailSubject = encodeURIComponent("Interview Invitation - Frontend Developer Role (React / TypeScript)");
  const emailBody = encodeURIComponent(
    `Hi Rakesh,\n\nWe came across your portfolio and were impressed with your work on enterprise RBAC platforms and AI streaming architectures at Yokogawa.\n\nWe would like to invite you for an introductory technical conversation for our Frontend Developer opening.\n\nBest regards,\n[Your Name / Company]`
  );
  const fastTrackMailto = `mailto:${PORTFOLIO_DATA.personal.email}?subject=${emailSubject}&body=${emailBody}`;

  return (
    <section id="recruiter-hub" className="relative py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      {/* Container with SpotlightCard */}
      <SpotlightCard
        spotlightColor="rgba(99, 102, 241, 0.3)"
        className="border-indigo-500/40 bg-slate-950/90 shadow-[0_0_50px_rgba(99,102,241,0.15)] rounded-3xl p-6 sm:p-10"
      >
        {/* Top Header Badge */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 mb-8 border-b border-slate-800">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 text-xs font-mono mb-2">
              <Sparkles className="w-3.5 h-3.5" />
              <span>30-Second Recruiter &amp; Hiring Manager Fast-Track</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-white">
              Candidate Executive Summary
            </h2>
            <p className="text-xs sm:text-sm text-slate-400 mt-1">
              Everything hiring teams need to evaluate Rakesh Kamble for Senior / Mid Frontend positions in 30 seconds.
            </p>
          </div>

          {/* Quick Action Badges */}
          <div className="flex flex-wrap items-center gap-2.5">
            <a
              href={fastTrackMailto}
              onClick={() => sounds.playChime()}
              className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-gradient-to-r from-indigo-600 to-cyan-600 hover:from-indigo-500 hover:to-cyan-500 text-white text-xs font-bold shadow-[0_0_20px_rgba(99,102,241,0.4)] transition-all cursor-pointer"
            >
              <Send className="w-3.5 h-3.5" />
              <span>Schedule Interview (1-Click)</span>
            </a>

            <button
              onClick={() => {
                sounds.playClick();
                setResumeOpen(true);
              }}
              className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-700 text-slate-200 text-xs font-semibold transition-all cursor-pointer"
            >
              <FileDown className="w-3.5 h-3.5 text-indigo-400" />
              <span>ATS PDF Resume</span>
            </button>
          </div>
        </div>

        {/* 3-Column Recruiter Matrix */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Column 1: Core Profile & Target Roles */}
          <div className="bg-slate-900/60 p-5 rounded-2xl border border-slate-800/80 flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-2 text-xs font-bold text-indigo-300 uppercase tracking-wider mb-3">
                <Briefcase className="w-4 h-4 text-cyan-400" />
                Target Position &amp; Role Fit
              </div>
              <ul className="space-y-2 text-xs text-slate-300">
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0 mt-0.5" />
                  <span><strong>Frontend Developer</strong> (React.js | TypeScript)</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0 mt-0.5" />
                  <span><strong>AI Streaming UI Engineer</strong> (ReadableStream)</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0 mt-0.5" />
                  <span><strong>Enterprise Platform Specialist</strong> (RBAC / 2GB Ingestion)</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0 mt-0.5" />
                  <span><strong>Next.js &amp; Design Systems Engineer</strong></span>
                </li>
              </ul>
            </div>

            <div className="mt-4 pt-3 border-t border-slate-800 text-[11px] font-mono text-slate-400 flex items-center justify-between">
              <span>Experience:</span>
              <span className="text-white font-bold">2.5+ Years Production</span>
            </div>
          </div>

          {/* Column 2: Day-1 Value & Production Proof */}
          <div className="bg-slate-900/60 p-5 rounded-2xl border border-slate-800/80 flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-2 text-xs font-bold text-indigo-300 uppercase tracking-wider mb-3">
                <Zap className="w-4 h-4 text-amber-400" />
                Proven Production Scale
              </div>
              <div className="space-y-2.5 text-xs text-slate-300">
                <div className="flex items-center justify-between bg-slate-950/60 p-2 rounded-xl border border-slate-800">
                  <span className="text-slate-400">Current Role:</span>
                  <span className="font-semibold text-white">Yokogawa India (Aug 2023 - Present)</span>
                </div>
                <div className="flex items-center justify-between bg-slate-950/60 p-2 rounded-xl border border-slate-800">
                  <span className="text-slate-400">Active Users:</span>
                  <span className="font-semibold text-cyan-300">5,000+ Enterprise / 3,000+ AI Chat</span>
                </div>
                <div className="flex items-center justify-between bg-slate-950/60 p-2 rounded-xl border border-slate-800">
                  <span className="text-slate-400">Largest Ingestion:</span>
                  <span className="font-semibold text-emerald-400">2GB Resumable Chunking</span>
                </div>
                <div className="flex items-center justify-between bg-slate-950/60 p-2 rounded-xl border border-slate-800">
                  <span className="text-slate-400">Education:</span>
                  <span className="font-semibold text-white">B.Tech Computer Science (2023)</span>
                </div>
              </div>
            </div>

            <div className="mt-4 pt-3 border-t border-slate-800 text-[11px] font-mono text-slate-400 flex items-center justify-between">
              <span>Ramp-up Time:</span>
              <span className="text-emerald-400 font-bold">Zero Days (Immediate Impact)</span>
            </div>
          </div>

          {/* Column 3: Logistics, Availability & Fast Contact */}
          <div className="bg-slate-900/60 p-5 rounded-2xl border border-slate-800/80 flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-2 text-xs font-bold text-indigo-300 uppercase tracking-wider mb-3">
                <Clock className="w-4 h-4 text-emerald-400" />
                Availability &amp; Direct Reach
              </div>

              <div className="space-y-2 text-xs">
                <div className="flex items-center justify-between py-1 border-b border-slate-800/80">
                  <span className="text-slate-400 flex items-center gap-1.5">
                    <MapPin className="w-3.5 h-3.5 text-cyan-400" /> Location:
                  </span>
                  <span className="font-semibold text-white">Bangalore, India</span>
                </div>

                <div className="flex items-center justify-between py-1 border-b border-slate-800/80">
                  <span className="text-slate-400 flex items-center gap-1.5">
                    <Calendar className="w-3.5 h-3.5 text-indigo-400" /> Notice Period:
                  </span>
                  <span className="font-semibold text-emerald-400">Serving / Immediate (30 Days)</span>
                </div>

                <div className="flex items-center justify-between py-1 border-b border-slate-800/80">
                  <span className="text-slate-400 flex items-center gap-1.5">
                    <Building className="w-3.5 h-3.5 text-purple-400" /> Work Preference:
                  </span>
                  <span className="font-semibold text-white">Hybrid / On-site / Remote</span>
                </div>
              </div>
            </div>

            {/* Direct Contact Shortcuts */}
            <div className="mt-4 pt-3 border-t border-slate-800 flex items-center gap-2">
              <a
                href={PORTFOLIO_DATA.personal.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 py-1.5 px-2.5 rounded-xl bg-slate-950 hover:bg-slate-800 border border-slate-700/80 text-[11px] font-mono text-cyan-300 flex items-center justify-center gap-1.5 transition-colors"
              >
                <LinkedinIcon className="w-3 h-3" />
                LinkedIn
              </a>

              <button
                onClick={handleCopyPhone}
                className="flex-1 py-1.5 px-2.5 rounded-xl bg-slate-950 hover:bg-slate-800 border border-slate-700/80 text-[11px] font-mono text-slate-200 flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
                title="Click to copy phone number"
              >
                <Phone className="w-3 h-3 text-emerald-400" />
                {copiedPhone ? "Copied!" : "Call / WA"}
              </button>
            </div>
          </div>
        </div>
      </SpotlightCard>
    </section>
  );
}
