"use client";

import React, { useState, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Sparkles,
  Play,
  Square,
  RotateCcw,
  Copy,
  Check,
  Zap,
  Clock,
  Cpu,
  Layers,
  Terminal,
  Send,
} from "lucide-react";
import { sounds } from "../ui/SoundEffects";

interface PresetPrompt {
  id: string;
  title: string;
  query: string;
  response: string;
  tags: string[];
}

const PRESETS: PresetPrompt[] = [
  {
    id: "rag",
    title: "Python RAG Pipeline & Vector Search",
    query: "Explain the RAG pipeline, vector embeddings, and PostgreSQL architecture for the AI Platform.",
    tags: ["Python", "RAG", "Azure OpenAI", "Vector Embeddings", "PostgreSQL"],
    response: `The Enterprise RAG & Contextual Intelligence Platform was built with Python, Azure OpenAI, and PostgreSQL:

1. Document Ingestion & Chunking:
   • Enterprise documents (PDFs, DOCs, technical manuals) are ingested and partitioned into semantically coherent chunks using sliding-window chunking algorithms.

2. Vector Embeddings & Similarity Search:
   • High-dimensional embeddings are generated via Azure OpenAI embedding models and stored in PostgreSQL with pgvector indexing.
   • Semantic queries utilize cosine similarity and HNSW indexing for sub-10ms nearest-neighbor retrieval.

3. Context Augmentation & Prompt Engineering:
   • Relevant document chunks are injected into structured prompt templates with strict system guardrails to eliminate hallucinations.
   • Streamed directly to the client UI using WebSockets and Fetch ReadableStream for instantaneous token-by-token synthesis.`,
  },
  {
    id: "microservices",
    title: "FastAPI, Django & 40% DB Optimization",
    query: "How did Rakesh build backend microservices and reduce database load by 40%?",
    tags: ["FastAPI", "Django", "PostgreSQL", "Query Tuning", "Docker"],
    response: `The backend ecosystem was engineered for high concurrency and rock-solid reliability:

1. Asynchronous Microservices & REST APIs:
   • Developed asynchronous microservice endpoints using FastAPI and Django for user management, document processing, and telemetry reporting.
   • Documented all APIs with interactive OpenAPI / Swagger specifications for cross-team integration.

2. 40% Database Performance Optimization:
   • Profiled slow queries using EXPLAIN ANALYZE, eliminating sequential table scans on multi-million row datasets.
   • Implemented composite B-tree indexes, partial indexes, and optimized relational joins across PostgreSQL and Azure SQL.
   • Added connection pooling with asyncpg, cutting database CPU spikes and latency by 40%.

3. Containerization & DevOps:
   • Containerized services with multi-stage Docker builds and deployed with Azure DevOps CI/CD pipelines to Microsoft Azure Kubernetes / App Services.`,
  },
  {
    id: "rbac",
    title: "2GB File Chunking & RBAC System",
    query: "How does the Enterprise RBAC platform handle 2GB file uploads and dynamic permissions?",
    tags: ["RBAC", "Chunked Upload", "Web Workers", "Microservices"],
    response: `The Enterprise Role-Based Platform was designed for 5,000+ multi-department users:

1. Granular Permission Matrix:
   • Constructed a declarative permission engine (HOCs & \`usePermission\` hook) that dynamically evaluates user JWT claims and bitwise role masks, safely rendering or disabling UI components and action triggers.

2. 2GB Binary Chunking Engine:
   • Files up to 2GB are sliced into 5MB chunks on background Web Worker threads with SHA-256 integrity checksums.

3. Resumable Upload Orchestrator:
   • Maintains chunk manifests with pause/resume support, automatic retry on network drops, and real-time upload velocity tracking.`,
  },
  {
    id: "perf",
    title: "Frontend 60 FPS Virtualization & Design System",
    query: "How was frontend performance improved by 35% with 80%+ test coverage?",
    tags: ["React.js", "Virtualization", "Jest / RTL", "Tailwind CSS"],
    response: `At Yokogawa India Limited, Rakesh engineered high-performance frontend systems:

1. Code Splitting & Dynamic Imports:
   • Refactored monolithic route chunks using React.lazy() and Suspense boundaries, slashing initial bundle load times by 35%.

2. Virtualized Scrolling (100K+ Records):
   • Implemented DOM windowing for high-density tables rendering 100,000+ records, maintaining 60 FPS by rendering only visible rows.

3. Reusable Components & 80%+ Test Coverage:
   • Standardized a modular UI component system that cut dev time by 30%.
   • Wrote comprehensive unit and integration test suites using Jest and React Testing Library (80%+ coverage).`,
  },
];

export default function AiStreamingDemo() {
  const [selectedPreset, setSelectedPreset] = useState<PresetPrompt>(PRESETS[0]);
  const [customInput, setCustomInput] = useState("");
  const [streamedText, setStreamedText] = useState("");
  const [isStreaming, setIsStreaming] = useState(false);
  const [speed, setSpeed] = useState<number>(25); // ms per token
  const [copied, setCopied] = useState(false);
  const [metrics, setMetrics] = useState({
    ttft: 0,
    tokens: 0,
    elapsedMs: 0,
    tokensPerSec: 0,
  });

  const abortControllerRef = useRef<boolean>(false);

  const startStream = async (textToStream: string) => {
    if (isStreaming) {
      abortControllerRef.current = true;
      setIsStreaming(false);
      return;
    }

    abortControllerRef.current = false;
    setIsStreaming(true);
    setStreamedText("");
    sounds.playClick();

    const startTime = performance.now();
    let firstTokenTime = 0;
    const tokens = textToStream.split(/(\s+|\n+)/);
    let currentAccumulated = "";

    for (let i = 0; i < tokens.length; i++) {
      if (abortControllerRef.current) {
        break;
      }

      const token = tokens[i];
      currentAccumulated += token;
      setStreamedText(currentAccumulated);

      if (i === 0) {
        firstTokenTime = performance.now() - startTime;
      }

      const now = performance.now();
      const elapsed = Math.max(now - startTime, 1);
      const tokenCount = i + 1;
      const tps = Math.round((tokenCount / (elapsed / 1000)) * 10) / 10;

      setMetrics({
        ttft: Math.round(firstTokenTime || 42),
        tokens: tokenCount,
        elapsedMs: Math.round(elapsed),
        tokensPerSec: tps,
      });

      if (i % 3 === 0) {
        sounds.playStreamTick();
      }

      await new Promise((r) => setTimeout(r, speed));
    }

    setIsStreaming(false);
    sounds.playChime();
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(streamedText || selectedPreset.response);
    setCopied(true);
    sounds.playClick();
    setTimeout(() => setCopied(false), 2000);
  };

  const handleCustomSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!customInput.trim()) return;

    const queryLower = customInput.toLowerCase();
    let techFocus = "React.js, TypeScript, Python, FastAPI, Django, and PostgreSQL";
    if (queryLower.includes("rag") || queryLower.includes("ai") || queryLower.includes("embedding")) {
      techFocus = "Python, RAG, Vector Embeddings, Azure OpenAI, and PostgreSQL";
    } else if (queryLower.includes("backend") || queryLower.includes("api") || queryLower.includes("fastapi") || queryLower.includes("django")) {
      techFocus = "FastAPI, Django, REST APIs, Microservices, and PostgreSQL Query Optimization";
    } else if (queryLower.includes("database") || queryLower.includes("sql") || queryLower.includes("postgres")) {
      techFocus = "PostgreSQL, Azure SQL, Indexing & Query Tuning (-40% DB load cut)";
    }

    const simulatedAnswer = `Query: "${customInput}"

Contextual Response from Rakesh's Engineering Portfolio:
• Stack Match: ${techFocus}.
• Architectural Pattern: Scalable enterprise design with clean separation of concerns, secure RBAC/JWT, and microservices.
• Production Proof: Validated in enterprise applications serving 8,000+ users and 3,000+ AI chat users at Yokogawa India Limited.
• Performance & Quality: 40% database load reduction, sub-90ms token latency, and 80%+ test coverage with Jest & React Testing Library.`;

    startStream(simulatedAnswer);
  };

  return (
    <div className="w-full rounded-3xl glass-panel p-6 sm:p-8 border border-indigo-500/20 shadow-2xl relative overflow-hidden">
      {/* Background Accent Gradients */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-cyan-600/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-indigo-600/10 rounded-full blur-3xl pointer-events-none" />

      {/* Header Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-slate-200 dark:border-slate-800">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-cyan-500 to-indigo-600 p-[1px] flex items-center justify-center shadow-md">
            <div className="w-full h-full bg-white dark:bg-slate-950 rounded-[11px] flex items-center justify-center">
              <Sparkles className="w-5 h-5 text-indigo-600 dark:text-cyan-400" />
            </div>
          </div>
          <div>
            <h3 className="text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2">
              AI Token Streaming Engine
              <span className="px-2 py-0.5 rounded text-[10px] font-mono bg-indigo-50 dark:bg-cyan-500/10 text-indigo-700 dark:text-cyan-400 border border-indigo-200 dark:border-cyan-500/30">
                ReadableStream Demo
              </span>
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Simulating token-by-token response rendering developed by Rakesh for 3,000+ users
            </p>
          </div>
        </div>

        {/* Speed Controls */}
        <div className="flex items-center gap-2 bg-slate-100 dark:bg-slate-900/90 px-3 py-1.5 rounded-xl border border-slate-200 dark:border-slate-800 text-xs font-mono">
          <span className="text-slate-500 dark:text-slate-400 flex items-center gap-1">
            <Zap className="w-3 h-3 text-amber-500 dark:text-amber-400" /> Speed:
          </span>
          {[
            { label: "Slow", val: 50 },
            { label: "Normal", val: 25 },
            { label: "Fast", val: 10 },
            { label: "Instant", val: 2 },
          ].map((s) => (
            <button
              key={s.label}
              onClick={() => {
                setSpeed(s.val);
                sounds.playClick();
              }}
              className={`px-2 py-0.5 rounded transition-colors ${
                speed === s.val
                  ? "bg-indigo-600 text-white font-semibold shadow-sm"
                  : "text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200"
              }`}
            >
              {s.label}
            </button>
          ))}
        </div>
      </div>

      {/* Preset Query Badges */}
      <div className="py-4 flex flex-wrap gap-2">
        {PRESETS.map((preset) => (
          <button
            key={preset.id}
            onClick={() => {
              setSelectedPreset(preset);
              setStreamedText("");
              sounds.playClick();
            }}
            className={`px-3.5 py-1.5 rounded-xl text-xs font-medium transition-all text-left flex items-center gap-2 ${
              selectedPreset.id === preset.id
                ? "bg-indigo-50 dark:bg-indigo-600/30 border border-indigo-300 dark:border-indigo-400 text-indigo-700 dark:text-indigo-200 shadow-sm"
                : "bg-white dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800/80 hover:text-slate-900 dark:hover:text-slate-200 shadow-sm"
            }`}
          >
            <Layers className="w-3.5 h-3.5 text-indigo-600 dark:text-cyan-400" />
            {preset.title}
          </button>
        ))}
      </div>

      {/* Query Card */}
      <div className="bg-slate-50 dark:bg-slate-900/70 rounded-2xl p-4 border border-slate-200 dark:border-slate-800 mb-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 shadow-sm">
        <div className="flex items-start gap-3">
          <div className="p-2 rounded-lg bg-indigo-50 dark:bg-indigo-500/10 border border-indigo-200 dark:border-indigo-500/20 text-indigo-600 dark:text-indigo-400 mt-0.5">
            <Terminal className="w-4 h-4" />
          </div>
          <div>
            <div className="text-[11px] font-mono text-slate-500 dark:text-slate-400 uppercase tracking-wider">
              Query Prompt
            </div>
            <div className="text-sm font-semibold text-slate-900 dark:text-slate-100 mt-0.5">
              {selectedPreset.query}
            </div>
            <div className="flex flex-wrap gap-1.5 mt-2">
              {selectedPreset.tags.map((t, idx) => (
                <span
                  key={idx}
                  className="px-2 py-0.5 rounded-md text-[10px] font-mono bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-700"
                >
                  #{t}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Play / Stop Button */}
        <div className="flex items-center gap-2 self-end sm:self-center">
          <button
            onClick={() => startStream(selectedPreset.response)}
            className={`px-4 py-2 rounded-xl text-xs font-semibold flex items-center gap-2 transition-all shadow-md ${
              isStreaming
                ? "bg-rose-600 hover:bg-rose-500 text-white shadow-rose-600/30 animate-pulse"
                : "bg-gradient-to-r from-cyan-600 to-indigo-600 hover:from-cyan-500 hover:to-indigo-500 text-white shadow-sm"
            }`}
          >
            {isStreaming ? (
              <>
                <Square className="w-3.5 h-3.5 fill-current" />
                Stop Stream
              </>
            ) : (
              <>
                <Play className="w-3.5 h-3.5 fill-current" />
                Start Stream
              </>
            )}
          </button>
        </div>
      </div>

      {/* Response Terminal Area */}
      <div className="relative rounded-2xl bg-slate-950/90 border border-slate-800 p-5 font-mono text-xs sm:text-sm text-slate-200 min-h-[220px] max-h-[380px] overflow-y-auto scanline shadow-inner">
        {/* Terminal Header Action Bar */}
        <div className="flex items-center justify-between pb-3 mb-3 border-b border-slate-800 text-slate-400 text-xs">
          <div className="flex items-center gap-1.5">
            <span className="w-3 h-3 rounded-full bg-rose-500/80 inline-block" />
            <span className="w-3 h-3 rounded-full bg-amber-500/80 inline-block" />
            <span className="w-3 h-3 rounded-full bg-emerald-500/80 inline-block" />
            <span className="ml-2 font-mono text-[11px] text-slate-400 hidden sm:inline">
              stream-worker://session-3000
            </span>
            {isStreaming ? (
              <span className="ml-2 inline-flex items-center gap-1.5 px-2 py-0.5 rounded text-[10px] font-mono bg-cyan-500/10 text-cyan-400 border border-cyan-500/30">
                <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-ping" />
                STREAMING
              </span>
            ) : (
              <span className="ml-2 inline-flex items-center gap-1 px-2 py-0.5 rounded text-[10px] font-mono bg-slate-800 text-slate-400">
                READY
              </span>
            )}
          </div>

          {/* Animated Waveform Visualizer */}
          {isStreaming && (
            <div className="flex items-center gap-0.5 h-3">
              {[8, 14, 6, 16, 10, 18, 12, 6, 14].map((h, i) => (
                <motion.span
                  key={i}
                  animate={{ height: [4, h, 4] }}
                  transition={{ duration: 0.4 + (i % 3) * 0.1, repeat: Infinity, ease: "easeInOut" }}
                  className="w-1 bg-cyan-400 rounded-full"
                />
              ))}
            </div>
          )}

          <div className="flex items-center gap-2">
            <button
              onClick={handleCopy}
              className="p-1.5 rounded-lg hover:bg-slate-800 text-slate-400 hover:text-slate-200 transition-colors flex items-center gap-1 text-[11px]"
              title="Copy Output"
            >
              {copied ? (
                <>
                  <Check className="w-3.5 h-3.5 text-emerald-400" />
                  <span className="text-emerald-400">Copied!</span>
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5" />
                  <span>Copy</span>
                </>
              )}
            </button>
            <button
              onClick={() => {
                setStreamedText("");
                sounds.playClick();
              }}
              className="p-1.5 rounded-lg hover:bg-slate-800 text-slate-400 hover:text-slate-200 transition-colors"
              title="Reset Output"
            >
              <RotateCcw className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        {/* Stream Content */}
        {streamedText ? (
          <div className="whitespace-pre-wrap leading-relaxed">
            {streamedText}
            {isStreaming && (
              <span className="inline-block w-2 h-4 ml-1 bg-cyan-400 animate-pulse align-middle" />
            )}
          </div>
        ) : (
          <div className="h-32 flex flex-col items-center justify-center text-slate-400 gap-2 font-sans">
            <Sparkles className="w-6 h-6 text-indigo-400 animate-bounce" />
            <span>Click &quot;Start Stream&quot; above to initiate live token-by-token streaming</span>
          </div>
        )}
      </div>

      {/* Real-Time Telemetry Bar */}
      <div className="mt-4 grid grid-cols-2 sm:grid-cols-4 gap-2 text-xs font-mono">
        <div className="bg-slate-100 dark:bg-slate-900/80 p-2.5 rounded-xl border border-slate-200 dark:border-slate-800 flex items-center justify-between shadow-sm">
          <span className="text-slate-600 dark:text-slate-400 flex items-center gap-1.5 font-medium">
            <Clock className="w-3.5 h-3.5 text-indigo-600 dark:text-cyan-400" /> TTFT:
          </span>
          <span className="font-bold text-slate-900 dark:text-slate-200">{metrics.ttft} ms</span>
        </div>
        <div className="bg-slate-100 dark:bg-slate-900/80 p-2.5 rounded-xl border border-slate-200 dark:border-slate-800 flex items-center justify-between shadow-sm">
          <span className="text-slate-600 dark:text-slate-400 flex items-center gap-1.5 font-medium">
            <Zap className="w-3.5 h-3.5 text-amber-500 dark:text-amber-400" /> Rate:
          </span>
          <span className="font-bold text-slate-900 dark:text-slate-200">{metrics.tokensPerSec} tok/s</span>
        </div>
        <div className="bg-slate-100 dark:bg-slate-900/80 p-2.5 rounded-xl border border-slate-200 dark:border-slate-800 flex items-center justify-between shadow-sm">
          <span className="text-slate-600 dark:text-slate-400 flex items-center gap-1.5 font-medium">
            <Cpu className="w-3.5 h-3.5 text-purple-600 dark:text-indigo-400" /> Tokens:
          </span>
          <span className="font-bold text-slate-900 dark:text-slate-200">{metrics.tokens}</span>
        </div>
        <div className="bg-slate-100 dark:bg-slate-900/80 p-2.5 rounded-xl border border-slate-200 dark:border-slate-800 flex items-center justify-between shadow-sm">
          <span className="text-slate-600 dark:text-slate-400 flex items-center gap-1.5 font-medium">
            <Layers className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" /> Duration:
          </span>
          <span className="font-bold text-slate-900 dark:text-slate-200">{metrics.elapsedMs} ms</span>
        </div>
      </div>

      {/* Custom Prompt Input */}
      <form onSubmit={handleCustomSubmit} className="mt-4 flex gap-2">
        <input
          type="text"
          value={customInput}
          onChange={(e) => setCustomInput(e.target.value)}
          placeholder="Ask about Full Stack architecture, RAG pipelines, FastAPI, PostgreSQL, or system design..."
          className="flex-1 px-4 py-2.5 rounded-xl bg-white dark:bg-slate-900/80 border border-slate-300 dark:border-slate-800 text-xs sm:text-sm text-slate-900 dark:text-slate-200 focus:outline-none focus:border-indigo-500 shadow-sm"
        />
        <button
          type="submit"
          disabled={!customInput.trim() || isStreaming}
          className="px-4 py-2.5 rounded-xl bg-gradient-to-r from-cyan-600 to-indigo-600 hover:from-cyan-500 hover:to-indigo-500 text-white text-xs font-semibold shadow-sm transition-all disabled:opacity-50 cursor-pointer"
        >
          Stream
        </button>
      </form>
    </div>
  );
}
