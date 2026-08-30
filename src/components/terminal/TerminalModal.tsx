"use client";

import React, { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Terminal as TerminalIcon, X, Maximize2, Minimize2, CornerDownLeft } from "lucide-react";
import { usePortfolioTheme, ThemePreset } from "../ui/ThemeContext";
import { PORTFOLIO_DATA } from "@/data/portfolioData";
import { sounds } from "../ui/SoundEffects";

interface CommandLog {
  id: string;
  command: string;
  output: React.ReactNode;
  timestamp: string;
}

export default function TerminalModal() {
  const {
    terminalOpen,
    setTerminalOpen,
    setResumeOpen,
    setTheme,
    setMode,
    toggleMode,
    toggleSound,
    soundEnabled,
  } = usePortfolioTheme();

  const [inputVal, setInputVal] = useState("");
  const [history, setHistory] = useState<string[]>([]);
  const [historyIndex, setHistoryIndex] = useState<number>(-1);
  const [isMaximized, setIsMaximized] = useState(false);
  const [logs, setLogs] = useState<CommandLog[]>([
    {
      id: "init",
      command: "welcome",
      output: (
        <div className="space-y-1 text-slate-300">
          <p className="text-cyan-400 font-bold">
            🚀 Rakesh Kamble Interactive Developer Shell v2.5.0
          </p>
          <p className="text-slate-400 text-xs">
            Type <span className="text-indigo-300 font-bold">&apos;help&apos;</span> to see all available commands, or <span className="text-indigo-300 font-bold">&apos;skills&apos;</span>, <span className="text-indigo-300 font-bold">&apos;projects&apos;</span>, <span className="text-indigo-300 font-bold">&apos;hire&apos;</span>.
          </p>
        </div>
      ),
      timestamp: new Date().toLocaleTimeString(),
    },
  ]);

  const inputRef = useRef<HTMLInputElement | null>(null);
  const bottomRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (terminalOpen) {
      setTimeout(() => inputRef.current?.focus(), 150);
    }
  }, [terminalOpen]);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [logs]);

  const handleCommand = (cmdStr: string) => {
    const trimmed = cmdStr.trim();
    if (!trimmed) return;

    sounds.playClick();
    setHistory((prev) => [...prev, trimmed]);
    setHistoryIndex(-1);

    const [cmd, ...args] = trimmed.toLowerCase().split(" ");
    let output: React.ReactNode = null;

    switch (cmd) {
      case "help":
        output = (
          <div className="space-y-1.5 text-xs text-slate-300">
            <p className="text-cyan-300 font-bold">Available Commands:</p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 font-mono text-[11px]">
              <div><span className="text-indigo-400 font-bold">about</span> - Summary &amp; background</div>
              <div><span className="text-indigo-400 font-bold">skills</span> - Technical skills &amp; proficiency</div>
              <div><span className="text-indigo-400 font-bold">projects</span> - Production projects &amp; architecture</div>
              <div><span className="text-indigo-400 font-bold">exp</span> - Experience at Yokogawa India</div>
              <div><span className="text-indigo-400 font-bold">edu</span> - Degree &amp; university details</div>
              <div><span className="text-indigo-400 font-bold">contact</span> - Email, LinkedIn, phone details</div>
              <div><span className="text-indigo-400 font-bold">hire</span> - Why hire Rakesh Kamble</div>
              <div><span className="text-indigo-400 font-bold">resume</span> - Open interactive ATS resume</div>
              <div><span className="text-indigo-400 font-bold">mode &lt;dark|light&gt;</span> - Switch light / dark mode</div>
              <div><span className="text-indigo-400 font-bold">theme &lt;name&gt;</span> - nebula | emerald | cyan | sunset</div>
              <div><span className="text-indigo-400 font-bold">sound &lt;toggle&gt;</span> - toggle audio synthesis</div>
              <div><span className="text-indigo-400 font-bold">clear</span> - Clear terminal screen</div>
            </div>
          </div>
        );
        break;

      case "about":
      case "whoami":
      case "bio":
        output = (
          <div className="space-y-1 text-xs text-slate-300">
            <p className="text-indigo-300 font-bold">{PORTFOLIO_DATA.personal.name}</p>
            <p className="text-cyan-300">{PORTFOLIO_DATA.personal.role}</p>
            <p className="text-slate-400 mt-1 leading-relaxed">{PORTFOLIO_DATA.personal.bio}</p>
          </div>
        );
        break;

      case "skills":
        output = (
          <div className="space-y-2 text-xs text-slate-300">
            <p className="text-cyan-300 font-bold">Key Technical Competencies:</p>
            {PORTFOLIO_DATA.skillCategories.map((cat, idx) => (
              <div key={idx} className="bg-slate-900/60 p-2 rounded-lg border border-slate-800">
                <span className="text-indigo-300 font-bold">{cat.name}: </span>
                <span className="text-slate-300">
                  {cat.skills.map((s) => `${s.name} (${s.level}%)`).join(", ")}
                </span>
              </div>
            ))}
          </div>
        );
        break;

      case "projects":
        output = (
          <div className="space-y-2 text-xs text-slate-300">
            <p className="text-cyan-300 font-bold">Featured Projects:</p>
            {PORTFOLIO_DATA.projects.map((p) => (
              <div key={p.id} className="bg-slate-900/60 p-2.5 rounded-lg border border-slate-800 space-y-1">
                <p className="text-indigo-300 font-bold">
                  {p.title} <span className="text-slate-500 font-normal">[{p.category}]</span>
                </p>
                <p className="text-slate-400">{p.tagline}</p>
                <p className="text-cyan-400 font-mono text-[11px]">
                  Stack: {p.techStack.join(" • ")}
                </p>
              </div>
            ))}
          </div>
        );
        break;

      case "exp":
      case "experience":
        output = (
          <div className="space-y-1.5 text-xs text-slate-300">
            {PORTFOLIO_DATA.experience.map((exp, idx) => (
              <div key={idx} className="bg-slate-900/60 p-2.5 rounded-lg border border-slate-800 space-y-1">
                <p className="text-cyan-300 font-bold">
                  {exp.role} @ {exp.company}
                </p>
                <p className="text-slate-400 font-mono text-[11px]">
                  {exp.period} | {exp.location}
                </p>
                <ul className="list-disc list-inside space-y-0.5 text-slate-300 mt-1 text-[11px]">
                  {exp.achievements.slice(0, 3).map((a, i) => (
                    <li key={i}>{a}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        );
        break;

      case "edu":
      case "education":
        output = (
          <div className="space-y-1 text-xs text-slate-300">
            {PORTFOLIO_DATA.education.map((edu, idx) => (
              <div key={idx} className="bg-slate-900/60 p-2.5 rounded-lg border border-slate-800">
                <p className="text-indigo-300 font-bold">{edu.degree}</p>
                <p className="text-slate-300">{edu.institution} ({edu.period})</p>
                <p className="text-slate-400 text-[11px]">{edu.location}</p>
              </div>
            ))}
          </div>
        );
        break;

      case "contact":
        output = (
          <div className="space-y-1 text-xs text-slate-300 font-mono">
            <p className="text-cyan-300 font-bold">Direct Contact Channels:</p>
            <p>📧 Email: <a href={`mailto:${PORTFOLIO_DATA.personal.email}`} className="text-indigo-400 underline">{PORTFOLIO_DATA.personal.email}</a></p>
            <p>📞 Phone: <span className="text-slate-200">{PORTFOLIO_DATA.personal.phone}</span></p>
            <p>💼 LinkedIn: <a href={PORTFOLIO_DATA.personal.linkedin} target="_blank" rel="noreferrer" className="text-indigo-400 underline">{PORTFOLIO_DATA.personal.linkedin}</a></p>
            <p>📍 Location: <span className="text-slate-200">{PORTFOLIO_DATA.personal.location}</span></p>
          </div>
        );
        break;

      case "hire":
        output = (
          <div className="p-3 rounded-lg bg-indigo-950/40 border border-indigo-500/40 text-xs space-y-1.5 text-slate-200">
            <p className="text-cyan-300 font-bold">✨ Why hire Rakesh Kamble?</p>
            <p>• {PORTFOLIO_DATA.personal.yearsOfExp} years of enterprise full-stack experience (React.js, TypeScript, Python, Django, FastAPI, PostgreSQL) serving 8,000+ users.</p>
            <p>• Hands-on expertise with RAG pipelines, vector embeddings, Azure OpenAI, and real-time streaming architectures.</p>
            <p>• Proven backend &amp; DB performance optimization cutting database load by 40%.</p>
            <p>• Production DevOps &amp; cloud deployment: Microsoft Azure, Docker, Kubernetes, CI/CD pipelines.</p>
            <p className="text-indigo-400 font-semibold pt-1">
              Ready to schedule an interview? Email directly at: {PORTFOLIO_DATA.personal.email}
            </p>
          </div>
        );
        break;

      case "resume":
      case "cv":
        setResumeOpen(true);
        output = <p className="text-emerald-400">Opening printable ATS-formatted resume modal...</p>;
        break;

      case "mode":
        if (args[0] === "light" || args[0] === "dark") {
          setMode(args[0]);
          output = <p className="text-emerald-400">Theme mode switched to: {args[0]}</p>;
        } else {
          toggleMode();
          output = <p className="text-emerald-400">Theme mode toggled.</p>;
        }
        break;

      case "theme":
        if (["nebula", "emerald", "cyan", "sunset"].includes(args[0])) {
          setTheme(args[0] as ThemePreset);
          output = <p className="text-emerald-400">Theme switched to: {args[0]}</p>;
        } else {
          output = <p className="text-rose-400">Usage: theme &lt;nebula | emerald | cyan | sunset&gt;</p>;
        }
        break;

      case "sound":
        toggleSound();
        output = <p className="text-cyan-300">Audio synthesizer is now: {soundEnabled ? "Disabled" : "Enabled"}</p>;
        break;

      case "clear":
      case "cls":
        setLogs([]);
        return;

      case "sudo":
      case "easter-egg":
        output = (
          <div className="p-2 rounded bg-amber-500/10 border border-amber-500/30 text-amber-300 text-xs">
            🎉 Nice try! You already have root access to explore all projects and live demos!
          </div>
        );
        break;

      default:
        output = (
          <p className="text-rose-400 text-xs">
            Command not recognized: &quot;{trimmed}&quot;. Type <span className="text-white font-bold">&apos;help&apos;</span> for commands list.
          </p>
        );
        break;
    }

    setLogs((prev) => [
      ...prev,
      {
        id: Math.random().toString(),
        command: trimmed,
        output,
        timestamp: new Date().toLocaleTimeString(),
      },
    ]);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") {
      handleCommand(inputVal);
      setInputVal("");
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      if (history.length > 0) {
        const nextIndex = historyIndex + 1 < history.length ? historyIndex + 1 : historyIndex;
        setHistoryIndex(nextIndex);
        setInputVal(history[history.length - 1 - nextIndex] || "");
      }
    } else if (e.key === "ArrowDown") {
      e.preventDefault();
      if (historyIndex > 0) {
        const nextIndex = historyIndex - 1;
        setHistoryIndex(nextIndex);
        setInputVal(history[history.length - 1 - nextIndex] || "");
      } else if (historyIndex === 0) {
        setHistoryIndex(-1);
        setInputVal("");
      }
    }
  };

  return (
    <AnimatePresence>
      {terminalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/70 backdrop-blur-md">
          <motion.div
            initial={{ opacity: 0, scale: 0.92, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.92, y: 20 }}
            className={`w-full bg-slate-950/95 border border-indigo-500/30 rounded-2xl shadow-[0_0_50px_rgba(0,0,0,0.8)] overflow-hidden flex flex-col transition-all duration-200 ${
              isMaximized ? "h-[90vh] max-w-6xl" : "h-[540px] max-w-3xl"
            }`}
          >
            {/* Terminal Header Window Bar */}
            <div className="bg-slate-900 px-4 py-3 border-b border-slate-800 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-rose-500/80 cursor-pointer" onClick={() => setTerminalOpen(false)} />
                <div className="w-3 h-3 rounded-full bg-amber-500/80 cursor-pointer" onClick={() => setIsMaximized(!isMaximized)} />
                <div className="w-3 h-3 rounded-full bg-emerald-500/80 cursor-pointer" onClick={() => setIsMaximized(!isMaximized)} />
                <div className="ml-3 flex items-center gap-1.5 text-xs font-mono text-slate-400">
                  <TerminalIcon className="w-3.5 h-3.5 text-cyan-400" />
                  <span>rakesh@portfolio:~ (zsh)</span>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={() => setIsMaximized(!isMaximized)}
                  className="p-1 rounded text-slate-400 hover:text-white"
                  title="Toggle Window Size"
                >
                  {isMaximized ? <Minimize2 className="w-3.5 h-3.5" /> : <Maximize2 className="w-3.5 h-3.5" />}
                </button>
                <button
                  onClick={() => setTerminalOpen(false)}
                  className="p-1 rounded text-slate-400 hover:text-white"
                  title="Close Terminal (Esc)"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Terminal Body Logs */}
            <div
              onClick={() => inputRef.current?.focus()}
              className="flex-1 p-4 sm:p-5 overflow-y-auto font-mono text-xs sm:text-sm space-y-3 cursor-text scanline"
            >
              {logs.map((log) => (
                <div key={log.id} className="space-y-1">
                  <div className="flex items-center gap-2 text-slate-400">
                    <span className="text-emerald-400 font-bold">rakesh@dev</span>
                    <span className="text-slate-600">:</span>
                    <span className="text-indigo-400 font-bold">~</span>
                    <span className="text-cyan-400 font-bold">$</span>
                    <span className="text-slate-100 font-semibold">{log.command}</span>
                    <span className="text-[10px] text-slate-400 ml-auto">{log.timestamp}</span>
                  </div>
                  <div className="pl-4 border-l border-slate-800/80 mt-1">{log.output}</div>
                </div>
              ))}
              <div ref={bottomRef} />
            </div>

            {/* Terminal Input Bar */}
            <div className="p-3 bg-slate-900/90 border-t border-slate-800 flex items-center gap-2">
              <div className="flex items-center gap-1.5 text-xs font-mono text-cyan-400 pl-2">
                <span className="text-emerald-400 font-bold">&gt;</span>
              </div>
              <input
                ref={inputRef}
                type="text"
                value={inputVal}
                onChange={(e) => setInputVal(e.target.value)}
                onKeyDown={handleKeyDown}
                placeholder="type 'help', 'skills', 'projects', 'hire', 'theme'..."
                className="flex-1 bg-transparent border-none outline-none font-mono text-xs sm:text-sm text-slate-100 placeholder:text-slate-400"
              />
              <button
                onClick={() => {
                  handleCommand(inputVal);
                  setInputVal("");
                }}
                className="p-1.5 rounded-lg bg-indigo-600/80 hover:bg-indigo-600 text-white text-xs"
              >
                <CornerDownLeft className="w-3.5 h-3.5" />
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
