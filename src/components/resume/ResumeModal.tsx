"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  X,
  Printer,
  Copy,
  Check,
  Mail,
  Phone,
  MapPin,
  Building2,
  GraduationCap,
} from "lucide-react";
import { LinkedinIcon } from "../ui/Icons";
import { usePortfolioTheme } from "../ui/ThemeContext";
import { PORTFOLIO_DATA } from "@/data/portfolioData";
import { sounds } from "../ui/SoundEffects";

export default function ResumeModal() {
  const { resumeOpen, setResumeOpen } = usePortfolioTheme();
  const [copied, setCopied] = useState(false);

  if (!resumeOpen) return null;

  const handlePrint = () => {
    sounds.playClick();
    window.print();
  };

  const handleCopyText = () => {
    sounds.playClick();
    const textResume = `
${PORTFOLIO_DATA.personal.name}
${PORTFOLIO_DATA.personal.role}
Email: ${PORTFOLIO_DATA.personal.email} | Phone: ${PORTFOLIO_DATA.personal.phone}
Location: ${PORTFOLIO_DATA.personal.location} | LinkedIn: ${PORTFOLIO_DATA.personal.linkedin}

PROFESSIONAL SUMMARY
${PORTFOLIO_DATA.personal.bio}

TECHNICAL SKILLS
• Frontend: React.js, TypeScript, JavaScript (ES6+), HTML5, CSS3, Next.js
• State Management: Redux Toolkit, RTK Query, React Context API
• Styling & UI: Tailwind CSS, SCSS, Material UI, Framer Motion
• API & Data: REST APIs, Axios, Fetch API, Streaming APIs (ReadableStream), JSON
• Performance Optimization: Code Splitting, Lazy Loading, Memoization (React.memo, useMemo, useCallback), Virtualized Lists, Debouncing & Throttling
• Architecture: Component-Based Architecture, Reusable Components, Clean Code, RBAC
• Cloud & DevOps: Azure App Service, CI/CD Pipelines, Git, GitHub, Postman, Figma
• Testing: Unit Testing, Jest, React Testing Library (RTL)

PROFESSIONAL EXPERIENCE
Yokogawa India Limited | Frontend Developer (React.js)
Aug 2023 – Present | Bangalore
• Enterprise Role-Based Management Platform (5,000+ active users): Dynamic RBAC UI rendering, token authentication, OTP validation, and 2GB large file upload chunking.
• AI-Powered Chat & Admin Analytics Platform (3,000+ active users): ChatGPT-like token streaming using Fetch/ReadableStream, sub-100ms latency, prompt engineering, and 500MB doc summarization.
• Performance & Architecture: Reduced bundle size by 40% using code splitting, lazy loading, and virtualized scrolling.

EDUCATION
Bachelor of Technology in Computer Science
Dayananda Sagar University (07/2019 – 07/2023) | Bangalore
    `.trim();

    navigator.clipboard.writeText(textResume);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <AnimatePresence>
      {resumeOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-6 bg-black/70 backdrop-blur-md overflow-y-auto">
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.94, y: 20 }}
            className="w-full max-w-4xl bg-white dark:bg-slate-950 border border-slate-200 dark:border-indigo-500/30 rounded-3xl shadow-2xl overflow-hidden flex flex-col max-h-[92vh] my-auto"
          >
            {/* Modal Controls Header */}
            <div className="no-print bg-slate-50 dark:bg-slate-900/90 px-6 py-4 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="text-sm font-bold text-slate-900 dark:text-white flex items-center gap-2">
                  📄 ATS-Formatted Resume
                </span>
                <span className="text-xs text-slate-500 dark:text-slate-400 font-mono hidden sm:inline">
                  (Rakesh Kamble - React.js / TypeScript)
                </span>
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={handleCopyText}
                  className="px-3 py-1.5 rounded-xl bg-slate-200 dark:bg-slate-800 hover:bg-slate-300 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300 text-xs font-medium flex items-center gap-1.5 transition-colors cursor-pointer"
                >
                  {copied ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
                      <span className="text-emerald-600 dark:text-emerald-400">Copied!</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      <span>Copy Text</span>
                    </>
                  )}
                </button>

                <button
                  onClick={handlePrint}
                  className="px-4 py-1.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-semibold flex items-center gap-1.5 shadow-sm transition-colors cursor-pointer"
                >
                  <Printer className="w-3.5 h-3.5" />
                  <span>Print / PDF</span>
                </button>

                <button
                  onClick={() => {
                    sounds.playClick();
                    setResumeOpen(false);
                  }}
                  className="p-1.5 rounded-xl bg-slate-200 dark:bg-slate-800 text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white transition-colors cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Printable Resume Sheet */}
            <div className="flex-1 p-6 sm:p-10 overflow-y-auto bg-white dark:bg-slate-900/30 text-slate-800 dark:text-slate-200 text-xs sm:text-sm font-sans space-y-6">
              {/* Header */}
              <div className="text-center pb-6 border-b border-slate-200 dark:border-slate-800">
                <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight">
                  {PORTFOLIO_DATA.personal.name}
                </h1>
                <p className="text-sm font-semibold text-indigo-600 dark:text-cyan-300 mt-1 font-mono">
                  {PORTFOLIO_DATA.personal.role}
                </p>

                <div className="flex flex-wrap items-center justify-center gap-3 mt-3 text-xs text-slate-600 dark:text-slate-400 font-mono">
                  <a
                    href={`mailto:${PORTFOLIO_DATA.personal.email}`}
                    className="flex items-center gap-1 text-slate-700 dark:text-slate-300 hover:underline"
                  >
                    <Mail className="w-3.5 h-3.5 text-indigo-600 dark:text-indigo-400" />
                    {PORTFOLIO_DATA.personal.email}
                  </a>
                  <span>•</span>
                  <span className="flex items-center gap-1">
                    <Phone className="w-3.5 h-3.5 text-indigo-600 dark:text-indigo-400" />
                    {PORTFOLIO_DATA.personal.phone}
                  </span>
                  <span>•</span>
                  <span className="flex items-center gap-1">
                    <MapPin className="w-3.5 h-3.5 text-indigo-600 dark:text-indigo-400" />
                    {PORTFOLIO_DATA.personal.location}
                  </span>
                  <span>•</span>
                  <a
                    href={PORTFOLIO_DATA.personal.linkedin}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center gap-1 text-indigo-600 dark:text-indigo-400 hover:underline"
                  >
                    <LinkedinIcon className="w-3.5 h-3.5" />
                    LinkedIn Profile
                  </a>
                </div>
              </div>

              {/* Summary */}
              <div>
                <h2 className="text-xs font-mono font-bold uppercase tracking-wider text-indigo-600 dark:text-indigo-400 border-b border-slate-200 dark:border-slate-800 pb-1 mb-2">
                  Professional Summary
                </h2>
                <p className="text-slate-700 dark:text-slate-300 leading-relaxed text-xs sm:text-sm">
                  {PORTFOLIO_DATA.personal.bio}
                </p>
              </div>

              {/* Technical Skills */}
              <div>
                <h2 className="text-xs font-mono font-bold uppercase tracking-wider text-indigo-600 dark:text-indigo-400 border-b border-slate-200 dark:border-slate-800 pb-1 mb-2">
                  Technical Skills
                </h2>
                <div className="space-y-1.5 text-xs text-slate-700 dark:text-slate-300">
                  <p>
                    <strong className="text-slate-900 dark:text-white">Frontend:</strong> React.js, Next.js (App Router), TypeScript, JavaScript (ES6+), HTML5, CSS3
                  </p>
                  <p>
                    <strong className="text-slate-900 dark:text-white">State Management:</strong> Redux Toolkit, RTK Query, React Context API
                  </p>
                  <p>
                    <strong className="text-slate-900 dark:text-white">Styling &amp; UI:</strong> Tailwind CSS, SCSS, Material UI, Framer Motion, Glassmorphism
                  </p>
                  <p>
                    <strong className="text-slate-900 dark:text-white">API &amp; Data Handling:</strong> REST APIs, Axios, Fetch API, Streaming APIs (ReadableStream), JSON, Async/Await
                  </p>
                  <p>
                    <strong className="text-slate-900 dark:text-white">Performance:</strong> Code Splitting, Lazy Loading, React.memo, useMemo, useCallback, Virtualized Lists
                  </p>
                  <p>
                    <strong className="text-slate-900 dark:text-white">Cloud &amp; Tooling:</strong> Azure App Service, CI/CD, Git, GitHub, Postman, Figma, Jest, RTL
                  </p>
                </div>
              </div>

              {/* Experience */}
              <div>
                <h2 className="text-xs font-mono font-bold uppercase tracking-wider text-indigo-600 dark:text-indigo-400 border-b border-slate-200 dark:border-slate-800 pb-1 mb-3">
                  Professional Experience
                </h2>
                {PORTFOLIO_DATA.experience.map((exp, idx) => (
                  <div key={idx} className="space-y-2 mb-4">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between text-xs sm:text-sm">
                      <div className="font-bold text-slate-900 dark:text-white flex items-center gap-1.5">
                        <Building2 className="w-3.5 h-3.5 text-indigo-600 dark:text-indigo-400" />
                        {exp.company} — <span className="text-indigo-600 dark:text-cyan-300 font-semibold">{exp.role}</span>
                      </div>
                      <span className="font-mono text-slate-500 dark:text-slate-400 text-xs">
                        {exp.period} | {exp.location}
                      </span>
                    </div>

                    <ul className="list-disc list-inside space-y-1 text-xs text-slate-700 dark:text-slate-300 pl-1 leading-relaxed">
                      {exp.achievements.map((ach, aIdx) => (
                        <li key={aIdx}>{ach}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>

              {/* Education */}
              <div>
                <h2 className="text-xs font-mono font-bold uppercase tracking-wider text-indigo-600 dark:text-indigo-400 border-b border-slate-200 dark:border-slate-800 pb-1 mb-2">
                  Education
                </h2>
                {PORTFOLIO_DATA.education.map((edu, idx) => (
                  <div key={idx} className="flex flex-col sm:flex-row sm:items-center justify-between text-xs sm:text-sm">
                    <div>
                      <div className="font-bold text-slate-900 dark:text-white flex items-center gap-1.5">
                        <GraduationCap className="w-3.5 h-3.5 text-purple-600 dark:text-purple-400" />
                        {edu.degree}
                      </div>
                      <div className="text-slate-600 dark:text-slate-400 text-xs">{edu.institution}</div>
                    </div>
                    <span className="font-mono text-slate-500 dark:text-slate-400 text-xs mt-1 sm:mt-0">
                      {edu.period} | {edu.location}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
