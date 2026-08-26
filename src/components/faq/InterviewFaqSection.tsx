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
  Users,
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
    question: "How do you handle state architecture & performance for 5,000+ enterprise users?",
    category: "Architecture & Scale",
    icon: ShieldCheck,
    answer:
      "At Yokogawa, I architected state management using Redux Toolkit and RTK Query with normalized data slices. We segregated global auth/permissions from localized server cache. By implementing memoized selectors (Reselect) and preventing deep component prop drilling, we reduced unnecessary component re-renders by 35% and kept the main UI thread at 60 FPS.",
    keyTakeaways: [
      "Normalized Redux slices with RTK Query automated caching",
      "Reselect memoized selectors for zero redundant re-renders",
      "Separation of global auth/RBAC from local transactional state",
    ],
  },
  {
    question: "How did you optimize token-by-token streaming for 3,000 AI chat users?",
    category: "Real-time AI",
    icon: Bot,
    answer:
      "Instead of traditional HTTP polling, I implemented a streaming UI architecture utilizing the Fetch ReadableStream API with text/event-stream UTF-8 chunk decoders. We engineered a backpressure throttling mechanism to batch micro-tokens during high throughput, reducing DOM reflows and slashing Time-to-First-Token (TTFT) by 40% for over 3,000 users.",
    keyTakeaways: [
      "Native Fetch ReadableStream API with TextDecoder stream pipelining",
      "Backpressure throttling to prevent DOM reflow thrashing",
      "40% reduction in Time-to-First-Token (TTFT)",
    ],
  },
  {
    question: "How do you handle reliable 2GB chunked file uploads over unstable networks?",
    category: "Performance & Reliability",
    icon: Zap,
    answer:
      "I engineered a multi-threaded upload pipeline using Dedicated Web Workers. The worker slices large 2GB binary files into 5MB chunks, computes cryptographic SHA-256 integrity hashes off the main thread, and transmits chunks sequentially with automatic exponential backoff retries upon network interruptions.",
    keyTakeaways: [
      "Dedicated Web Worker offloading for zero UI freeze",
      "SHA-256 cryptographic chunk checksum validation",
      "Automatic resumable state persistence upon network reconnect",
    ],
  },
  {
    question: "How do you ensure accessibility (WCAG 2.1 AA) and cross-browser consistency?",
    category: "Frontend Quality",
    icon: Layers,
    answer:
      "Every component is built with semantic HTML5 elements, appropriate ARIA roles, full keyboard navigation traps for modals/drawers, and rigorous 4.5:1 color contrast ratios. We integrate automated axe-core accessibility audits in CI/CD and validate cross-browser behavior across Chrome, Firefox, Safari, and Edge.",
    keyTakeaways: [
      "WCAG 2.1 AA compliance with 4.5:1 contrast standards",
      "Full keyboard navigation & Focus Trap modal handling",
      "Automated axe-core regression checks in CI/CD pipeline",
    ],
  },
  {
    question: "How do you work with product managers, UX designers, and backend teams in Agile?",
    category: "Collaboration",
    icon: Users,
    answer:
      "I actively participate in sprint planning, architecture RFC reviews, and UX handoffs in Figma. I believe in establishing strict API contracts (OpenAPI / TypeScript interfaces) early to unblock parallel development and maintain weekly demo cadence for rapid feedback.",
    keyTakeaways: [
      "Early API contract alignment via TypeScript types",
      "Figma design system token parity & semantic reuse",
      "Proactive sprint velocity & cross-functional communication",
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
          Engineering <span className="text-gradient">Philosophy &amp; Answers</span>
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-slate-400 text-sm sm:text-base mt-4"
        >
          Direct answers to technical screening and system design questions asked by engineering leads and CTOs.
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
