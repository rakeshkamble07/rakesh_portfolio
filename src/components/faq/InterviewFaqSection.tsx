"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  HelpCircle,
  ChevronDown,
  Sparkles,
  ShieldCheck,
  Zap,
  Bot,
  Layers,
  Server,
  Database,
} from "lucide-react";
import { sounds } from "../ui/SoundEffects";
import SpotlightCard from "../ui/SpotlightCard";

interface FaqItem {
  question: string;
  category: string;
  icon: React.ElementType;
  answer: string;
  keyTakeaways: string[];
}

const FAQS: FaqItem[] = [
  {
    question: "How do you architect scalable Full Stack systems for 8,000+ enterprise users?",
    category: "Full Stack & Microservices",
    icon: Server,
    answer:
      "At Yokogawa, I built scalable full-stack applications integrating React.js and TypeScript on the frontend with Python, Django, and FastAPI on the backend. We decoupled services via an API Gateway with Swagger-documented REST APIs and normalized Redux Toolkit slices with RTK Query caching. This reduced redundant requests, segregated permissions, and maintained sub-50ms API response latency.",
    keyTakeaways: [
      "FastAPI & Django async microservices with OpenAPI / Swagger specs",
      "Normalized Redux slices & RTK Query automated caching on frontend",
      "API Gateway routing with centralized JWT / OTP authentication",
    ],
  },
  {
    question: "How did you build and optimize the RAG pipeline and real-time streaming UI for 3,000 AI users?",
    category: "RAG & Generative AI",
    icon: Bot,
    answer:
      "I engineered an end-to-end RAG architecture in Python using vector embeddings and semantic search over PostgreSQL for contextual document intelligence. On the client side, I built a ChatGPT-like streaming UI using WebSockets and the native Fetch ReadableStream API with text/event-stream UTF-8 chunk decoders, slashing Time-to-First-Token (TTFT) and providing instant contextual answers.",
    keyTakeaways: [
      "Python RAG pipeline with high-dimensional vector embeddings & semantic search",
      "Fetch ReadableStream & WebSocket streaming for sub-90ms token delivery",
      "Azure OpenAI integration with structured prompt engineering templates",
    ],
  },
  {
    question: "How did you optimize PostgreSQL and Azure SQL performance by 40%?",
    category: "Database & Performance",
    icon: Database,
    answer:
      "I conducted comprehensive query analysis using EXPLAIN ANALYZE to identify sequential scans, unindexed foreign key lookups, and expensive joins. By introducing composite B-tree and partial indexes, rewriting subqueries to CTEs, and implementing connection pooling with asyncpg, we reduced average query execution time and cut overall database CPU/memory load by 40%.",
    keyTakeaways: [
      "EXPLAIN ANALYZE profiling to eliminate high-cost table scans",
      "Strategic composite & partial indexing on high-frequency filters",
      "40% reduction in overall database CPU and memory load",
    ],
  },
  {
    question: "How do you implement enterprise RBAC, JWT authentication, and OTP secure login?",
    category: "Security & Auth",
    icon: ShieldCheck,
    answer:
      "I built a unified authentication and authorization pipeline using short-lived JWT access tokens with secure refresh token rotation and multi-factor OTP verification. Role-based policies (Admin, Manager, Lead, Member, Auditor) are enforced at the API Gateway level before touching microservices, and mapped to dynamic route guards and element-level states in React.",
    keyTakeaways: [
      "Multi-tier RBAC enforced at API Gateway and UI route guards",
      "Short-lived JWTs + secure token rotation & OTP login verification",
      "Granular permission matrix evaluated with sub-15ms overhead",
    ],
  },
  {
    question: "How do you handle containerization, CI/CD, and client delivery in Agile/Scrum?",
    category: "DevOps & Collaboration",
    icon: Layers,
    answer:
      "I containerize frontend and backend microservices using multi-stage Docker builds to keep image sizes lean, orchestrated via Kubernetes and deployed with automated Azure DevOps CI/CD pipelines. I communicate directly with clients and stakeholders for requirement gathering, sprint grooming, and feature delivery in Agile/Scrum.",
    keyTakeaways: [
      "Multi-stage Docker images & Kubernetes orchestration on Microsoft Azure",
      "Automated Azure DevOps CI/CD pipelines for zero-downtime releases",
      "Direct client requirement gathering & Agile/Scrum delivery",
    ],
  },
];

export default function InterviewFaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggleFaq = (index: number) => {
    sounds.playClick();
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section id="interview-faq" className="relative py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      {/* Header */}
      <div className="text-center max-w-3xl mx-auto mb-14">
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 text-xs font-mono mb-4"
        >
          <HelpCircle className="w-3.5 h-3.5" />
          <span>Technical Interview &amp; Architecture Q&amp;A</span>
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight"
        >
          Full Stack <span className="text-gradient">Philosophy &amp; Answers</span>
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-slate-400 text-sm sm:text-base mt-4"
        >
          Direct answers to system design, database optimization, RAG pipelines, and full-stack architecture questions asked by engineering leads and CTOs.
        </motion.p>
      </div>

      {/* FAQ Accordion List */}
      <div className="max-w-4xl mx-auto space-y-4">
        {FAQS.map((faq, idx) => {
          const isOpen = openIndex === idx;
          const Icon = faq.icon;

          return (
            <SpotlightCard
              key={idx}
              spotlightColor="rgba(99, 102, 241, 0.2)"
              className="p-0 border-slate-800/80 bg-slate-950/80 rounded-2xl overflow-hidden"
            >
              {/* Question Trigger */}
              <button
                onClick={() => toggleFaq(idx)}
                className="w-full p-5 sm:p-6 text-left flex items-center justify-between gap-4 cursor-pointer group"
              >
                <div className="flex items-center gap-3.5">
                  <div
                    className={`w-9 h-9 rounded-xl flex items-center justify-center transition-colors shrink-0 ${
                      isOpen
                        ? "bg-indigo-600/30 text-cyan-400 border border-indigo-400/40"
                        : "bg-slate-900 text-slate-400 border border-slate-800 group-hover:text-slate-200"
                    }`}
                  >
                    <Icon className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="text-xs font-mono text-cyan-400/80 block mb-0.5">
                      {faq.category}
                    </span>
                    <h3 className="text-sm sm:text-base font-bold text-white group-hover:text-cyan-300 transition-colors">
                      {faq.question}
                    </h3>
                  </div>
                </div>

                <div
                  className={`p-1.5 rounded-lg bg-slate-900 text-slate-400 transition-transform duration-300 shrink-0 ${
                    isOpen ? "rotate-180 text-cyan-300 bg-indigo-950/80" : ""
                  }`}
                >
                  <ChevronDown className="w-4 h-4" />
                </div>
              </button>

              {/* Answer Body */}
              <AnimatePresence>
                {isOpen && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3 }}
                    className="overflow-hidden"
                  >
                    <div className="px-5 sm:px-6 pb-6 pt-2 border-t border-slate-900 text-xs sm:text-sm text-slate-300 leading-relaxed space-y-4">
                      <p>{faq.answer}</p>

                      {/* Bullet Highlights */}
                      <div className="bg-slate-900/90 p-4 rounded-xl border border-slate-800 space-y-2">
                        <div className="text-[11px] font-mono text-cyan-300 font-bold uppercase tracking-wider flex items-center gap-1.5">
                          <Sparkles className="w-3 h-3 text-amber-400" />
                          Key Architectural Takeaways:
                        </div>
                        {faq.keyTakeaways.map((point, pIdx) => (
                          <div key={pIdx} className="flex items-start gap-2 text-xs text-slate-300">
                            <span className="text-emerald-400 font-bold">•</span>
                            <span>{point}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </SpotlightCard>
          );
        })}
      </div>
    </section>
  );
}
