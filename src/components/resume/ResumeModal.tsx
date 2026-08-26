"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  X,
  Printer,
  Copy,
  Check,
  Download,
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
        <div className="fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-6 bg-black/80 backdrop-blur-md overflow-y-auto">
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.94, y: 20 }}
            className="w-full max-w-4xl bg-slate-950/98 border border-indigo-500/30 rounded-3xl shadow-[0_0_50px_rgba(0,0,0,0.9)] overflow-hidden flex flex-col max-h-[92vh] my-auto"
          >
            {/* Modal Controls Header */}
            <div className="no-print bg-slate-900/90 px-6 py-4 border-b border-slate-800 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="text-sm font-bold text-white flex items-center gap-2">
                  📄 ATS-Formatted Resume
                </span>
                <span className="text-xs text-slate-400 font-mono hidden sm:inline">
                  (Rakesh Kamble - React.js / TypeScript)
                </span>
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={handleCopyText}
                  className="px-3 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-medium flex items-center gap-1.5 transition-colors"
                >
                  {copied ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-emerald-400" />
                      <span className="text-emerald-400">Copied!</span>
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
                  className="px-4 py-1.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-semibold flex items-center gap-1.5 shadow-md transition-colors"
                >
                  <Printer className="w-3.5 h-3.5" />
                  <span>Print / PDF</span>
                </button>

                <button
                  onClick={() => {
                    sounds.playClick();
                    setResumeOpen(false);
                  }}
                  className="p-1.5 rounded-xl bg-slate-800 text-slate-400 hover:text-white transition-colors"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Printable Resume Sheet */}
            <div className="flex-1 p-6 sm:p-10 overflow-y-auto bg-slate-900/30 text-slate-200 text-xs sm:text-sm font-sans space-y-6">
              {/* Header */}
              <div className="text-center pb-6 border-b border-slate-800">
                <h1 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
                  {PORTFOLIO_DATA.personal.name}
                </h1>
                <p className="text-sm font-semibold text-cyan-300 mt-1 font-mono">
                  {PORTFOLIO_DATA.personal.role}
                </p>

                <div className="flex flex-wrap items-center justify-center gap-3 mt-3 text-xs text-slate-400 font-mono">
                  <a
                    href={`mailto:${PORTFOLIO_DATA.personal.email}`}
                    className="flex items-center gap-1 text-slate-300 hover:underline"
                  >
                    <Mail className="w-3.5 h-3.5 text-indigo-400" />
                    {PORTFOLIO_DATA.personal.email}
                  </a>
                  <span>•</span>
                  <span className="flex items-center gap-1">
                    <Phone className="w-3.5 h-3.5 text-indigo-400" />
                    {PORTFOLIO_DATA.personal.phone}
                  </span>
                  <span>•</span>
                  <span className="flex items-center gap-1">
                    <MapPin className="w-3.5 h-3.5 text-indigo-400" />
                    {PORTFOLIO_DATA.personal.location}
                  </span>
                  <span>•</span>
                  <a
                    href={PORTFOLIO_DATA.personal.linkedin}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center gap-1 text-indigo-400 hover:underline"
                  >
                    <LinkedinIcon className="w-3.5 h-3.5" />
                    LinkedIn Profile
                  </a>
                </div>
              </div>

              {/* Summary */}
              <div>
                <h2 className="text-xs font-mono font-bold uppercase tracking-wider text-indigo-400 border-b border-slate-800 pb-1 mb-2">
                  Professional Summary
                </h2>
                <p className="text-slate-300 leading-relaxed text-xs sm:text-sm">
                  {PORTFOLIO_DATA.personal.bio}
                </p>
              </div>

              {/* Technical Skills */}
              <div>
                <h2 className="text-xs font-mono font-bold uppercase tracking-wider text-indigo-400 border-b border-slate-800 pb-1 mb-2">
                  Technical Skills
                </h2>
                <div className="space-y-1.5 text-xs text-slate-300">
                  <p>
                    <strong className="text-white">Frontend:</strong> React.js, Next.js (App Router), TypeScript, JavaScript (ES6+), HTML5, CSS3
                  </p>
                  <p>
                    <strong className="text-white">State Management:</strong> Redux Toolkit, RTK Query, React Context API
                  </p>
                  <p>
                    <strong className="text-white">Styling &amp; UI:</strong> Tailwind CSS, SCSS, Material UI, Framer Motion, Glassmorphism
                  </p>
                  <p>
                    <strong className="text-white">API &amp; Data Handling:</strong> REST APIs, Axios, Fetch API, Streaming APIs (ReadableStream), JSON, Async/Await
                  </p>
                  <p>
                    <strong className="text-white">Performance Optimization:</strong> Code Splitting, Lazy Loading, Memoization (React.memo, useMemo, useCallback), Virtualized Lists, Debouncing &amp; Throttling
                  </p>
                  <p>
                    <strong className="text-white">Architecture &amp; Best Practices:</strong> Component-Based Architecture, Reusable Components, Clean Code, RBAC
                  </p>
                  <p>
                    <strong className="text-white">Tools &amp; Cloud:</strong> Git, GitHub, Azure DevOps, Azure App Service, CI/CD Pipelines, Postman, Figma, VS Code
                  </p>
                  <p>
                    <strong className="text-white">AI &amp; Advanced:</strong> Generative AI Integration, AI Chat Interfaces, Prompt Engineering, Document Summarization
                  </p>
                  <p>
                    <strong className="text-white">Testing &amp; Accessibility:</strong> Unit Testing, Jest, React Testing Library (RTL), WCAG 2.1 AA Compliance
                  </p>
                </div>
              </div>

              {/* Experience */}
              <div>
                <h2 className="text-xs font-mono font-bold uppercase tracking-wider text-indigo-400 border-b border-slate-800 pb-1 mb-3">
                  Professional Experience
                </h2>
                {PORTFOLIO_DATA.experience.map((exp, idx) => (
                  <div key={idx} className="space-y-2">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between">
                      <div>
                        <span className="font-bold text-white text-sm sm:text-base">{exp.company}</span>
                        <span className="text-slate-400 text-xs sm:text-sm"> — {exp.role}</span>
                      </div>
                      <span className="text-xs font-mono text-cyan-400">
                        {exp.period} | {exp.location}
                      </span>
                    </div>

                    <div className="space-y-1.5 pl-2">
                      <div className="font-semibold text-xs text-indigo-300 mt-2">
                        Enterprise Role-Based Management Platform (5,000+ Users):
                      </div>
                      <ul className="list-disc list-inside space-y-1 text-xs text-slate-300 leading-relaxed">
                        <li>Developed a scalable enterprise web application supporting user management, approvals, inquiries, and workflows for 5,000+ users.</li>
                        <li>Implemented Role-Based Access Control (RBAC) with dynamic UI rendering for secure permission-driven access.</li>
                        <li>Built authentication flows including login, OTP validation, and session handling for protected routes.</li>
                        <li>Developed large file upload functionality (up to 2GB) using optimized API chunking and progress tracking.</li>
                        <li>Reduced bundle size by 40% and optimized rendering using code splitting, lazy loading, and memoization.</li>
                        <li>Integrated REST APIs with state management using Redux Toolkit, caching, and optimistic UI updates.</li>
                      </ul>

                      <div className="font-semibold text-xs text-indigo-300 mt-3">
                        AI-Powered Chat &amp; Admin Analytics Platform (3,000+ Users):
                      </div>
                      <ul className="list-disc list-inside space-y-1 text-xs text-slate-300 leading-relaxed">
                        <li>Built a real-time ChatGPT-like streaming chat platform used by 3,000+ users with token-by-token response rendering via Fetch ReadableStream.</li>
                        <li>Implemented document upload supporting files up to 500MB with progress tracking and summarization workflows.</li>
                        <li>Created an admin analytics dashboard to monitor token usage, user behavior, and system performance metrics in real time.</li>
                        <li>Wrote unit tests for reusable components and streaming functions using Jest and React Testing Library (RTL).</li>
                      </ul>
                    </div>
                  </div>
                ))}
              </div>

              {/* Education */}
              <div>
                <h2 className="text-xs font-mono font-bold uppercase tracking-wider text-indigo-400 border-b border-slate-800 pb-1 mb-2">
                  Education
                </h2>
                {PORTFOLIO_DATA.education.map((edu, idx) => (
                  <div key={idx} className="flex flex-col sm:flex-row sm:items-center justify-between text-xs">
                    <div>
                      <strong className="text-white">{edu.degree}</strong>
                      <span className="text-slate-400"> — {edu.institution}</span>
                    </div>
                    <span className="text-slate-400 font-mono">{edu.period} | {edu.location}</span>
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
