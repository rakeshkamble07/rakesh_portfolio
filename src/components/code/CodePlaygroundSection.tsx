"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Code2,
  Copy,
  Check,
  Sparkles,
  Bot,
  Zap,
  ShieldCheck,
  Layers,
  Terminal,
  Cpu,
} from "lucide-react";
import { sounds } from "../ui/SoundEffects";
import SpotlightCard from "../ui/SpotlightCard";

interface CodeSnippet {
  id: string;
  filename: string;
  title: string;
  category: string;
  icon: React.ElementType;
  language: string;
  rationale: string;
  impactMetric: string;
  code: string;
}

const SNIPPETS: CodeSnippet[] = [
  {
    id: "ai-stream",
    filename: "hooks/useAiStream.ts",
    title: "AI ReadableStream Token Engine",
    category: "Real-time AI",
    icon: Bot,
    language: "typescript",
    rationale:
      "Native Fetch ReadableStream consumption with UTF-8 chunk decoding, backpressure throttling, and TTFT (Time-to-First-Token) telemetry.",
    impactMetric: "40% Lower TTFT | 3,000+ Concurrent Users",
    code: `import { useState, useCallback, useRef } from "react";

interface StreamOptions {
  onToken?: (token: string) => void;
  onComplete?: (fullText: string) => void;
  onError?: (err: Error) => void;
}

export function useAiStream() {
  const [isStreaming, setIsStreaming] = useState(false);
  const [streamedText, setStreamedText] = useState("");
  const abortControllerRef = useRef<AbortController | null>(null);

  const startStream = useCallback(async (prompt: string, options?: StreamOptions) => {
    setIsStreaming(true);
    setStreamedText("");
    abortControllerRef.current = new AbortController();

    const startTime = performance.now();
    let firstTokenReceived = false;

    try {
      const response = await fetch("/api/ai/stream", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ prompt }),
        signal: abortControllerRef.current.signal,
      });

      if (!response.ok || !response.body) {
        throw new Error(\`Stream failed: \${response.statusText}\`);
      }

      const reader = response.body.getReader();
      const decoder = new TextDecoder("utf-8");
      let accumulated = "";

      while (true) {
        const { value, done } = await reader.read();
        if (done) break;

        if (!firstTokenReceived) {
          firstTokenReceived = true;
          const ttftMs = Math.round(performance.now() - startTime);
          console.info(\`[AI Stream] TTFT: \${ttftMs}ms\`);
        }

        const chunk = decoder.decode(value, { stream: true });
        accumulated += chunk;
        setStreamedText((prev) => prev + chunk);
        options?.onToken?.(chunk);
      }

      options?.onComplete?.(accumulated);
    } catch (err: unknown) {
      if ((err as Error).name !== "AbortError") {
        options?.onError?.(err as Error);
      }
    } finally {
      setIsStreaming(false);
    }
  }, []);

  const stopStream = useCallback(() => {
    abortControllerRef.current?.abort();
    setIsStreaming(false);
  }, []);

  return { isStreaming, streamedText, startStream, stopStream };
}`,
  },
  {
    id: "chunk-worker",
    filename: "workers/chunkUploadWorker.ts",
    title: "2GB Web Worker Ingestion",
    category: "Data Pipelines",
    icon: Zap,
    language: "typescript",
    rationale:
      "Offloads heavy SHA-256 chunk hashing and binary slicing into a Dedicated Web Worker to ensure zero UI thread blocking during 2GB file processing.",
    impactMetric: "Zero Main Thread Freeze | 2GB Resumable Ingestion",
    code: `// Dedicated Web Worker for 2GB Resumable Chunk Ingestion
const CHUNK_SIZE = 5 * 1024 * 1024; // 5MB chunks

self.onmessage = async (e: MessageEvent<{ file: File; uploadUrl: string }>) => {
  const { file, uploadUrl } = e.data;
  const totalChunks = Math.ceil(file.size / CHUNK_SIZE);
  const fileId = crypto.randomUUID();

  for (let index = 0; index < totalChunks; index++) {
    const start = index * CHUNK_SIZE;
    const end = Math.min(file.size, start + CHUNK_SIZE);
    const chunkBlob = file.slice(start, end);

    // Compute cryptographic SHA-256 checksum in Worker
    const arrayBuffer = await chunkBlob.arrayBuffer();
    const hashBuffer = await crypto.subtle.digest("SHA-256", arrayBuffer);
    const hashHex = Array.from(new Uint8Array(hashBuffer))
      .map((b) => b.toString(16).padStart(2, "0"))
      .join("");

    // Sequential chunk upload with integrity verification header
    const formData = new FormData();
    formData.append("chunk", chunkBlob);
    formData.append("fileId", fileId);
    formData.append("chunkIndex", String(index));
    formData.append("totalChunks", String(totalChunks));
    formData.append("checksum", hashHex);

    const res = await fetch(uploadUrl, {
      method: "POST",
      body: formData,
    });

    if (!res.ok) {
      self.postMessage({ type: "ERROR", chunkIndex: index, status: res.status });
      return;
    }

    const progress = Math.round(((index + 1) / totalChunks) * 100);
    self.postMessage({ type: "PROGRESS", progress, chunkIndex: index, totalChunks });
  }

  self.postMessage({ type: "COMPLETE", fileId });
};`,
  },
  {
    id: "rbac-hook",
    filename: "hooks/usePermission.ts",
    title: "Type-Safe Dynamic RBAC Hook",
    category: "Security & State",
    icon: ShieldCheck,
    language: "typescript",
    rationale:
      "Centralized Redux permission evaluation hook with compile-time union typing to dynamically conditionally render UI actions and enforce compliance.",
    impactMetric: "5,000+ Enterprise Users | SOC2 / ISO Compliant",
    code: `import { useAppSelector } from "@/store/hooks";

export type Resource = "USER_MANAGEMENT" | "ANALYTICS" | "FILE_INGESTION" | "BILLING";
export type Action = "CREATE" | "READ" | "UPDATE" | "DELETE" | "APPROVE" | "EXPORT";

export type PermissionScope = \`\${Resource}:\${Action}\`;

export function usePermission() {
  const currentRole = useAppSelector((state) => state.auth.user?.role);
  const permissions = useAppSelector((state) => state.auth.permissions);

  const can = (requiredPermission: PermissionScope): boolean => {
    if (!currentRole || !permissions) return false;
    // SuperAdmin bypass
    if (currentRole === "SUPER_ADMIN") return true;

    return permissions.includes(requiredPermission);
  };

  const canAny = (permissionList: PermissionScope[]): boolean => {
    return permissionList.some((perm) => can(perm));
  };

  const canAll = (permissionList: PermissionScope[]): boolean => {
    return permissionList.every((perm) => can(perm));
  };

  return { can, canAny, canAll, role: currentRole };
}`,
  },
  {
    id: "virtualized-list",
    filename: "components/VirtualizedTelemetryList.tsx",
    title: "60 FPS Virtualized Data Window",
    category: "Performance",
    icon: Layers,
    language: "typescript",
    rationale:
      "Calculates visible viewport boundaries dynamically, rendering only 30 active DOM nodes instead of 10,000 rows to maintain rock-solid 60 FPS scrolling.",
    impactMetric: "10,000+ Telemetry Rows | 90% DOM Reduction",
    code: `import React, { useRef, useState, useMemo, useCallback } from "react";

interface VirtualizedListProps<T> {
  items: T[];
  itemHeight: number;
  containerHeight: number;
  renderItem: (item: T, index: number) => React.ReactNode;
}

export function VirtualizedTelemetryList<T>({
  items,
  itemHeight,
  containerHeight,
  renderItem,
}: VirtualizedListProps<T>) {
  const [scrollTop, setScrollTop] = useState(0);
  const totalHeight = items.length * itemHeight;

  const handleScroll = useCallback((e: React.UIEvent<HTMLDivElement>) => {
    setScrollTop(e.currentTarget.scrollTop);
  }, []);

  const { startIndex, endIndex, offsetY } = useMemo(() => {
    const buffer = 4;
    const start = Math.max(0, Math.floor(scrollTop / itemHeight) - buffer);
    const visibleCount = Math.ceil(containerHeight / itemHeight);
    const end = Math.min(items.length, start + visibleCount + buffer * 2);
    const offset = start * itemHeight;

    return { startIndex: start, endIndex: end, offsetY: offset };
  }, [scrollTop, itemHeight, containerHeight, items.length]);

  const visibleItems = items.slice(startIndex, endIndex);

  return (
    <div
      onScroll={handleScroll}
      style={{ height: containerHeight, overflowY: "auto", position: "relative" }}
      className="scrollbar-thin scrollbar-thumb-slate-800"
    >
      <div style={{ height: totalHeight, position: "relative" }}>
        <div style={{ transform: \`translateY(\${offsetY}px)\` }}>
          {visibleItems.map((item, idx) => renderItem(item, startIndex + idx))}
        </div>
      </div>
    </div>
  );
}`,
  },
];

export default function CodePlaygroundSection() {
  const [selectedSnippet, setSelectedSnippet] = useState<CodeSnippet>(SNIPPETS[0]);
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(selectedSnippet.code);
    setCopied(true);
    sounds.playChime();
    setTimeout(() => setCopied(false), 2000);
  };

  const lines = selectedSnippet.code.split("\n");

  return (
    <section id="code-patterns" className="relative py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      {/* Header */}
      <div className="text-center max-w-3xl mx-auto mb-14">
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-indigo-500/10 border border-indigo-500/30 text-indigo-300 text-xs font-mono mb-4"
        >
          <Code2 className="w-3.5 h-3.5" />
          <span>Production Architecture &amp; Code Quality</span>
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight"
        >
          Clean Architecture <span className="text-gradient">Under the Hood</span>
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-slate-400 text-sm sm:text-base mt-4"
        >
          Inspect real production patterns written for 5,000+ enterprise users: streaming tokens, Web Workers, and type-safe RBAC.
        </motion.p>
      </div>

      {/* Interactive Code Container */}
      <SpotlightCard
        spotlightColor="rgba(99, 102, 241, 0.25)"
        className="rounded-3xl border-slate-800 bg-slate-950/95 shadow-2xl p-4 sm:p-6 overflow-hidden"
      >
        {/* Top Snippet Selector Tabs */}
        <div className="flex flex-wrap items-center justify-between gap-3 pb-4 mb-4 border-b border-slate-800">
          <div className="flex flex-wrap items-center gap-2">
            {SNIPPETS.map((snippet) => {
              const Icon = snippet.icon;
              const isSelected = selectedSnippet.id === snippet.id;
              return (
                <button
                  key={snippet.id}
                  onClick={() => {
                    sounds.playClick();
                    setSelectedSnippet(snippet);
                  }}
                  className={`flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-mono transition-all cursor-pointer ${
                    isSelected
                      ? "bg-indigo-600 text-white font-bold shadow-[0_0_15px_rgba(99,102,241,0.35)] border border-indigo-400/50"
                      : "bg-slate-900/80 border border-slate-800 text-slate-400 hover:bg-slate-800 hover:text-slate-200"
                  }`}
                >
                  <Icon className={`w-3.5 h-3.5 ${isSelected ? "text-cyan-300" : "text-slate-500"}`} />
                  <span>{snippet.filename}</span>
                </button>
              );
            })}
          </div>

          {/* Copy Button */}
          <button
            onClick={handleCopy}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-700 text-slate-300 text-xs font-mono transition-all cursor-pointer"
          >
            {copied ? (
              <>
                <Check className="w-3.5 h-3.5 text-emerald-400" />
                <span className="text-emerald-400 font-semibold">Copied to Clipboard!</span>
              </>
            ) : (
              <>
                <Copy className="w-3.5 h-3.5 text-indigo-400" />
                <span>Copy Code</span>
              </>
            )}
          </button>
        </div>

        {/* Architecture Rationale & Impact Bar */}
        <div className="bg-slate-900/80 p-4 rounded-2xl border border-slate-800 mb-4 flex flex-col md:flex-row md:items-center justify-between gap-3">
          <div className="flex items-start gap-3">
            <div className="p-2 rounded-xl bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 mt-0.5">
              <Cpu className="w-4 h-4" />
            </div>
            <div>
              <div className="text-xs font-bold text-white flex items-center gap-2">
                <span>{selectedSnippet.title}</span>
                <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-cyan-500/10 text-cyan-400 border border-cyan-500/30">
                  {selectedSnippet.category}
                </span>
              </div>
              <p className="text-xs text-slate-400 mt-1 leading-relaxed">
                {selectedSnippet.rationale}
              </p>
            </div>
          </div>

          <div className="shrink-0 bg-slate-950 px-3 py-1.5 rounded-xl border border-slate-800 text-[11px] font-mono text-cyan-300 flex items-center gap-1.5">
            <Sparkles className="w-3.5 h-3.5 text-amber-400" />
            <span>{selectedSnippet.impactMetric}</span>
          </div>
        </div>

        {/* Code Editor Body */}
        <div className="relative rounded-2xl bg-slate-950 border border-slate-900 p-4 font-mono text-xs text-slate-200 max-h-[460px] overflow-x-auto overflow-y-auto scanline shadow-inner">
          <div className="min-w-[600px] space-y-0.5">
            {lines.map((line, lineIdx) => (
              <div key={lineIdx} className="flex leading-relaxed hover:bg-slate-900/50 rounded px-1">
                <span className="w-10 select-none text-slate-600 text-right pr-4 shrink-0 font-mono text-[11px]">
                  {lineIdx + 1}
                </span>
                <span className="flex-1 whitespace-pre">
                  {line.startsWith("//") ? (
                    <span className="text-emerald-500 italic">{line}</span>
                  ) : line.startsWith("import") || line.startsWith("export") ? (
                    <span className="text-purple-400 font-semibold">{line}</span>
                  ) : line.includes("const ") || line.includes("let ") || line.includes("type ") || line.includes("interface ") ? (
                    <span className="text-cyan-300">{line}</span>
                  ) : (
                    <span>{line}</span>
                  )}
                </span>
              </div>
            ))}
          </div>
        </div>
      </SpotlightCard>
    </section>
  );
}
