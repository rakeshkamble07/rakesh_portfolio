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
  FolderGit2,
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
Phone: ${PORTFOLIO_DATA.personal.phone} | Email: ${PORTFOLIO_DATA.personal.email} | LinkedIn: ${PORTFOLIO_DATA.personal.linkedin} | Location: ${PORTFOLIO_DATA.personal.location}

OVERVIEW
${PORTFOLIO_DATA.personal.bio}

TECHNICAL SKILLS
• Programming Languages: JavaScript, TypeScript, Python, SQL, HTML5, CSS3
• Frontend Development: React.js, Next.js, Redux Toolkit, RTK Query, Tailwind CSS, SCSS, Material UI, Responsive Design
• Backend & Frameworks: FastAPI, Django, REST API, WebSockets, Microservices, API Gateway, JWT, OAuth 2.0, Swagger
• AI & GenAI: Generative AI, RAG, LLM Integration, AI Agents / Agentic AI, Vector Embeddings, Prompt Engineering, AI Chat Applications
• Databases & Messaging: PostgreSQL, Azure SQL, MongoDB
• Cloud & DevOps: Microsoft Azure, Docker, Kubernetes, CI/CD, Azure DevOps, Git, Environment Management
• Software Engineering & Practices: System Design, Secure Coding, Requirement Analysis, Requirements Analysis & Traceability, Effort Estimation, Software Metrics, Technical Documentation, Agile, Scrum
• Tools & Methodologies: Git, Jest, React Testing Library, Postman, VS Code, Figma

EXPERIENCE
Full Stack Developer (React.js, Python) | Aug 2023 – Present
Yokogawa India Limited | Bangalore, India
– Built scalable enterprise applications using React.js, TypeScript, Python, and Django for 8,000+ users using REST APIs.
– Developed RAG-based AI features using Python, vector embeddings, and semantic search for document search and automated insights.
– Implemented RBAC, JWT authentication, and OTP-based secure login for role-based enterprise workflows.
– Improved PostgreSQL and Azure SQL performance through indexing and query optimization, reducing database load by 40%.
– Developed microservices, API Gateway integrations, and Swagger-documented REST APIs for user management, document processing, and analytics.
– Improved frontend performance by 35% using code splitting, lazy loading, memoization, and virtualization for 100K+ records.
– Built reusable components, cutting UI dev time by 30%; wrote unit tests with Jest and React Testing Library (80%+ coverage).
– Deployed applications using Azure, Docker, Kubernetes, and CI/CD, while collaborating with clients on requirements, system design, and delivery.
– Communicated directly with clients and stakeholders for requirement gathering, system design, and feature delivery in Agile/Scrum.

PROJECTS
Enterprise Role-Based Management Platform | React.js, TypeScript, Redux Toolkit, PostgreSQL, Azure SQL, Microservices
– Built scalable React.js applications for 5,000+ users, covering user management, approvals, events, and document workflows.
– Developed 2GB chunked & resumable file uploads with progress tracking.
– Built real-time analytics dashboards and integrated REST APIs with backend microservices.
– Implemented Azure DevOps CI/CD and Docker-based frontend deployment.

AI-Powered Chat & Admin Analytics Platform (RAG Pipeline) | React.js, Python, Django, RAG, Azure OpenAI, PostgreSQL
– Built real-time AI chat application using React.js, RAG, and Azure OpenAI for 3,000+ users.
– Developed ChatGPT-like streaming UI using Fetch API and WebSockets.
– Integrated RAG, vector embeddings, semantic search, and PostgreSQL for contextual AI responses.
– Built real-time admin analytics dashboards and microservice API integrations.

EDUCATION
Bachelor of Technology in Computer Science (07/2019 – 07/2023)
Dayananda Sagar University | Bangalore, India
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
                  (Rakesh Kamble - Full Stack Developer)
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
                <p className="text-sm font-bold text-indigo-600 dark:text-cyan-300 mt-1 font-mono">
                  {PORTFOLIO_DATA.personal.role}
                </p>

                <div className="flex flex-wrap items-center justify-center gap-3 mt-3 text-xs text-slate-600 dark:text-slate-400 font-mono">
                  <span className="flex items-center gap-1">
                    <Phone className="w-3.5 h-3.5 text-indigo-600 dark:text-indigo-400" />
                    {PORTFOLIO_DATA.personal.phone}
                  </span>
                  <span>•</span>
                  <a
                    href={`mailto:${PORTFOLIO_DATA.personal.email}`}
                    className="flex items-center gap-1 text-slate-700 dark:text-slate-300 hover:underline"
                  >
                    <Mail className="w-3.5 h-3.5 text-indigo-600 dark:text-indigo-400" />
                    {PORTFOLIO_DATA.personal.email}
                  </a>
                  <span>•</span>
                  <a
                    href={PORTFOLIO_DATA.personal.linkedin}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center gap-1 text-indigo-600 dark:text-indigo-400 hover:underline"
                  >
                    <LinkedinIcon className="w-3.5 h-3.5" />
                    LinkedIn
                  </a>
                  <span>•</span>
                  <span className="flex items-center gap-1">
                    <MapPin className="w-3.5 h-3.5 text-indigo-600 dark:text-indigo-400" />
                    {PORTFOLIO_DATA.personal.location}
                  </span>
                </div>
              </div>

              {/* Overview */}
              <div>
                <h2 className="text-xs font-mono font-bold uppercase tracking-wider text-indigo-600 dark:text-indigo-400 border-b border-slate-200 dark:border-slate-800 pb-1 mb-2">
                  Overview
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
                    <strong className="text-slate-900 dark:text-white">Programming Languages:</strong> JavaScript, TypeScript, Python, SQL, HTML5, CSS3
                  </p>
                  <p>
                    <strong className="text-slate-900 dark:text-white">Frontend Development:</strong> React.js, Next.js, Redux Toolkit, RTK Query, Tailwind CSS, SCSS, Material UI, Responsive Design
                  </p>
                  <p>
                    <strong className="text-slate-900 dark:text-white">Backend &amp; Frameworks:</strong> FastAPI, Django, REST API, WebSockets, Microservices, API Gateway, JWT, OAuth 2.0, Swagger
                  </p>
                  <p>
                    <strong className="text-slate-900 dark:text-white">AI &amp; GenAI:</strong> Generative AI, RAG, LLM Integration, AI Agents / Agentic AI, Vector Embeddings, Prompt Engineering, AI Chat Applications
                  </p>
                  <p>
                    <strong className="text-slate-900 dark:text-white">Databases &amp; Messaging:</strong> PostgreSQL, Azure SQL, MongoDB
                  </p>
                  <p>
                    <strong className="text-slate-900 dark:text-white">Cloud &amp; DevOps:</strong> Microsoft Azure, Docker, Kubernetes, CI/CD, Azure DevOps, Git, Environment Management
                  </p>
                  <p>
                    <strong className="text-slate-900 dark:text-white">Software Engineering &amp; Practices:</strong> System Design, Secure Coding, Requirement Analysis, Requirements Analysis &amp; Traceability, Effort Estimation, Software Metrics, Technical Documentation, Agile, Scrum
                  </p>
                  <p>
                    <strong className="text-slate-900 dark:text-white">Tools &amp; Methodologies:</strong> Git, Jest, React Testing Library, Postman, VS Code, Figma
                  </p>
                </div>
              </div>

              {/* Experience */}
              <div>
                <h2 className="text-xs font-mono font-bold uppercase tracking-wider text-indigo-600 dark:text-indigo-400 border-b border-slate-200 dark:border-slate-800 pb-1 mb-3">
                  Experience
                </h2>
                {PORTFOLIO_DATA.experience.map((exp, idx) => (
                  <div key={idx} className="space-y-2 mb-4">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between text-xs sm:text-sm">
                      <div className="font-bold text-slate-900 dark:text-white flex items-center gap-1.5">
                        <Building2 className="w-3.5 h-3.5 text-indigo-600 dark:text-indigo-400" />
                        {exp.role} — <span className="text-indigo-600 dark:text-cyan-300 font-semibold">{exp.company}</span>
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

              {/* Projects */}
              <div>
                <h2 className="text-xs font-mono font-bold uppercase tracking-wider text-indigo-600 dark:text-indigo-400 border-b border-slate-200 dark:border-slate-800 pb-1 mb-3">
                  Projects
                </h2>
                <div className="space-y-4">
                  <div className="space-y-1.5">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between text-xs sm:text-sm">
                      <div className="font-bold text-slate-900 dark:text-white flex items-center gap-1.5">
                        <FolderGit2 className="w-3.5 h-3.5 text-indigo-600 dark:text-indigo-400" />
                        Enterprise Role-Based Management Platform
                      </div>
                      <span className="font-mono text-slate-500 dark:text-slate-400 text-[11px]">
                        React.js, TypeScript, Redux Toolkit, PostgreSQL, Azure SQL, Microservices
                      </span>
                    </div>
                    <ul className="list-disc list-inside space-y-1 text-xs text-slate-700 dark:text-slate-300 pl-1">
                      <li>Built scalable React.js applications for 5,000+ users, covering user management, approvals, events, and document workflows.</li>
                      <li>Developed 2GB chunked &amp; resumable file uploads with progress tracking.</li>
                      <li>Built real-time analytics dashboards and integrated REST APIs with backend microservices.</li>
                      <li>Implemented Azure DevOps CI/CD and Docker-based frontend deployment.</li>
                    </ul>
                  </div>

                  <div className="space-y-1.5">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between text-xs sm:text-sm">
                      <div className="font-bold text-slate-900 dark:text-white flex items-center gap-1.5">
                        <FolderGit2 className="w-3.5 h-3.5 text-purple-600 dark:text-purple-400" />
                        AI-Powered Chat &amp; Admin Analytics Platform (RAG Pipeline)
                      </div>
                      <span className="font-mono text-slate-500 dark:text-slate-400 text-[11px]">
                        React.js, Python, Django, RAG, Azure OpenAI, PostgreSQL
                      </span>
                    </div>
                    <ul className="list-disc list-inside space-y-1 text-xs text-slate-700 dark:text-slate-300 pl-1">
                      <li>Built real-time AI chat application using React.js, RAG, and Azure OpenAI for 3,000+ users.</li>
                      <li>Developed ChatGPT-like streaming UI using Fetch API and WebSockets.</li>
                      <li>Integrated RAG, vector embeddings, semantic search, and PostgreSQL for contextual AI responses.</li>
                      <li>Built real-time admin analytics dashboards and microservice API integrations.</li>
                    </ul>
                  </div>
                </div>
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
