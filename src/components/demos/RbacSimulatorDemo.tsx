"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ShieldCheck,
  UploadCloud,
  FileCheck2,
  AlertTriangle,
  Lock,
  Unlock,
  CheckCircle2,
  XCircle,
  Pause,
  Play,
  RotateCcw,
  Users,
  Activity,
  Layers,
} from "lucide-react";
import { sounds } from "../ui/SoundEffects";

type RoleType = "SUPER_ADMIN" | "DEPT_MANAGER" | "FULLSTACK_DEV" | "AUDITOR_GUEST";

interface RoleConfig {
  id: RoleType;
  title: string;
  badgeColor: string;
  description: string;
  permissions: {
    uploadLargeFiles: boolean;
    maxUploadSizeGB: number;
    approveWorkflows: boolean;
    deleteRecords: boolean;
    viewAuditTelemetry: boolean;
    manageUsers: boolean;
  };
}

const ROLES: RoleConfig[] = [
  {
    id: "SUPER_ADMIN",
    title: "Super Admin",
    badgeColor: "bg-purple-500/20 text-purple-300 border-purple-500/40",
    description: "Unrestricted enterprise privileges with full workflow approval and 2GB chunked upload ingestion.",
    permissions: {
      uploadLargeFiles: true,
      maxUploadSizeGB: 2.0,
      approveWorkflows: true,
      deleteRecords: true,
      viewAuditTelemetry: true,
      manageUsers: true,
    },
  },
  {
    id: "DEPT_MANAGER",
    title: "Dept Manager",
    badgeColor: "bg-indigo-500/20 text-indigo-300 border-indigo-500/40",
    description: "Can approve department inquiries and upload operational files up to 1GB.",
    permissions: {
      uploadLargeFiles: true,
      maxUploadSizeGB: 1.0,
      approveWorkflows: true,
      deleteRecords: false,
      viewAuditTelemetry: true,
      manageUsers: false,
    },
  },
  {
    id: "FULLSTACK_DEV",
    title: "Full Stack Dev",
    badgeColor: "bg-cyan-500/20 text-cyan-300 border-cyan-500/40",
    description: "Can draft REST APIs, trigger sandbox builds, test microservices, and upload payloads up to 500MB.",
    permissions: {
      uploadLargeFiles: true,
      maxUploadSizeGB: 0.5,
      approveWorkflows: false,
      deleteRecords: false,
      viewAuditTelemetry: false,
      manageUsers: false,
    },
  },
  {
    id: "AUDITOR_GUEST",
    title: "Auditor / Guest",
    badgeColor: "bg-slate-700/40 text-slate-300 border-slate-600",
    description: "Read-only access to published records. Mutating actions strictly blocked by RBAC guards.",
    permissions: {
      uploadLargeFiles: false,
      maxUploadSizeGB: 0,
      approveWorkflows: false,
      deleteRecords: false,
      viewAuditTelemetry: false,
      manageUsers: false,
    },
  },
];

export default function RbacSimulatorDemo() {
  const [currentRole, setCurrentRole] = useState<RoleConfig>(ROLES[0]);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [uploading, setUploading] = useState(false);
  const [uploadPaused, setUploadPaused] = useState(false);
  const [currentChunk, setCurrentChunk] = useState(0);
  const [totalChunks] = useState(400); // 400 * 5MB = 2000MB (2GB)
  const [simulatedAlert, setSimulatedAlert] = useState<string | null>(null);
  const [workflowStatus, setWorkflowStatus] = useState<"PENDING" | "APPROVED" | "REJECTED">("PENDING");

  // Chunked upload simulation effect
  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (uploading && !uploadPaused && uploadProgress < 100) {
      interval = setInterval(() => {
        setUploadProgress((prev) => {
          const next = prev + 1.25;
          const chunkNum = Math.min(Math.floor((next / 100) * totalChunks), totalChunks);
          setCurrentChunk(chunkNum);

          if (next >= 100) {
            setUploading(false);
            sounds.playChime();
            return 100;
          }
          return next;
        });
      }, 50);
    }
    return () => clearInterval(interval);
  }, [uploading, uploadPaused, uploadProgress, totalChunks]);

  const handleRoleChange = (role: RoleConfig) => {
    sounds.playClick();
    setCurrentRole(role);
    setSimulatedAlert(null);
  };

  const handleStartUpload = () => {
    if (!currentRole.permissions.uploadLargeFiles) {
      triggerDenial("Upload Blocked: Your current role lacks 'FILE_INGESTION_WRITE' authorization.");
      return;
    }
    sounds.playClick();
    setUploadProgress(0);
    setCurrentChunk(0);
    setUploading(true);
    setUploadPaused(false);
  };

  const handleApproveWorkflow = (status: "APPROVED" | "REJECTED") => {
    if (!currentRole.permissions.approveWorkflows) {
      triggerDenial("Approval Denied: Only Department Managers and Super Admins can sign off workflows.");
      return;
    }
    sounds.playClick();
    setWorkflowStatus(status);
  };

  const triggerDenial = (msg: string) => {
    sounds.playClick();
    setSimulatedAlert(msg);
    setTimeout(() => {
      setSimulatedAlert(null);
    }, 4000);
  };

  return (
    <div className="w-full rounded-3xl glass-panel p-6 sm:p-8 border border-indigo-500/20 shadow-2xl relative overflow-hidden">
      {/* Background radial accent */}
      <div className="absolute top-0 left-1/3 w-80 h-80 bg-purple-600/10 rounded-full blur-3xl pointer-events-none" />

      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-slate-200 dark:border-slate-800">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-purple-500 to-indigo-600 p-[1px] flex items-center justify-center shadow-md">
            <div className="w-full h-full bg-white dark:bg-slate-950 rounded-[11px] flex items-center justify-center">
              <ShieldCheck className="w-5 h-5 text-purple-600 dark:text-purple-400" />
            </div>
          </div>
          <div>
            <h3 className="text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2">
              Enterprise RBAC &amp; 2GB Upload Engine
              <span className="px-2 py-0.5 rounded text-[10px] font-mono bg-purple-50 dark:bg-purple-500/10 text-purple-700 dark:text-purple-400 border border-purple-200 dark:border-purple-500/30">
                5,000+ User Platform
              </span>
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Interactive role-based UI gatekeeper with real-time permission evaluation &amp; chunk streaming
            </p>
          </div>
        </div>

        {/* Current Active Role Badge */}
        <div className="flex items-center gap-2">
          <span className="text-xs text-slate-500 dark:text-slate-400 font-mono">Active Session:</span>
          <span className={`px-3 py-1 rounded-full text-xs font-semibold border ${currentRole.badgeColor}`}>
            {currentRole.title}
          </span>
        </div>
      </div>

      {/* Role Switcher Tabs */}
      <div className="py-4">
        <div className="text-xs font-mono text-slate-500 dark:text-slate-400 mb-2 flex items-center gap-1.5">
          <Users className="w-3.5 h-3.5 text-indigo-600 dark:text-cyan-400" />
          <span>Switch Simulated User Identity:</span>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
          {ROLES.map((role) => {
            const isSelected = currentRole.id === role.id;
            return (
              <button
                key={role.id}
                onClick={() => handleRoleChange(role)}
                className={`p-3 rounded-2xl text-left border transition-all cursor-pointer ${
                  isSelected
                    ? "bg-white dark:bg-slate-800/90 border-indigo-500 shadow-md text-indigo-900 dark:text-white"
                    : "bg-slate-50 dark:bg-slate-900/60 border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800/50 hover:text-slate-900 dark:hover:text-slate-200 shadow-sm"
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold">{role.title}</span>
                  {isSelected ? (
                    <Unlock className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
                  ) : (
                    <Lock className="w-3.5 h-3.5 text-slate-400 dark:text-slate-600" />
                  )}
                </div>
                <div className="text-[10px] text-slate-500 dark:text-slate-400 mt-1 line-clamp-1">{role.description}</div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Permission Violation Alert Banner */}
      <AnimatePresence>
        {simulatedAlert && (
          <motion.div
            initial={{ opacity: 0, y: -10, height: 0 }}
            animate={{ opacity: 1, y: 0, height: "auto" }}
            exit={{ opacity: 0, y: -10, height: 0 }}
            className="mb-4 p-3.5 rounded-xl bg-rose-50 dark:bg-rose-500/15 border border-rose-200 dark:border-rose-500/40 text-rose-800 dark:text-rose-300 text-xs flex items-center gap-3 overflow-hidden shadow-lg"
          >
            <AlertTriangle className="w-5 h-5 text-rose-600 dark:text-rose-400 shrink-0" />
            <div className="flex-1 font-mono">{simulatedAlert}</div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Dual Interactive Panels: 2GB Upload Simulator & Workflow Approvals */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Panel 1: 2GB File Ingestion Chunk Engine */}
        <div className="bg-slate-50 dark:bg-slate-900/70 p-5 rounded-2xl border border-slate-200 dark:border-slate-800 flex flex-col justify-between shadow-sm">
          <div>
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs font-bold text-slate-800 dark:text-slate-200 flex items-center gap-1.5">
                <UploadCloud className="w-4 h-4 text-indigo-600 dark:text-cyan-400" />
                2GB Chunked Resumable Ingestion
              </span>
              <span className="text-[10px] font-mono text-slate-500 dark:text-slate-400">
                Limit: {currentRole.permissions.maxUploadSizeGB > 0 ? `${currentRole.permissions.maxUploadSizeGB} GB` : "0 MB (Blocked)"}
              </span>
            </div>

            <p className="text-xs text-slate-400 mb-4">
              Simulates Yokogawa&apos;s Web Worker chunking pipeline (5MB per chunk with SHA-256 validation).
            </p>

            {/* 40-Block Visualized Chunk Telemetry Matrix */}
            <div className="mb-3">
              <div className="flex items-center justify-between text-[11px] font-mono text-slate-400 mb-1.5">
                <span className="flex items-center gap-1">
                  <Activity className="w-3 h-3 text-cyan-400" />
                  Chunk Telemetry Grid (40x 50MB clusters):
                </span>
                <span className="text-cyan-300 font-semibold">
                  {uploading ? "STREAMING" : uploadProgress === 100 ? "VERIFIED" : "IDLE"}
                </span>
              </div>
              <div className="grid grid-cols-10 gap-1 bg-slate-950/80 p-2 rounded-xl border border-slate-800/80">
                {Array.from({ length: 40 }).map((_, blockIdx) => {
                  const percentPerBlock = 100 / 40;
                  const isBlockComplete = uploadProgress >= (blockIdx + 1) * percentPerBlock;
                  const isBlockActive =
                    uploadProgress >= blockIdx * percentPerBlock && !isBlockComplete;

                  return (
                    <motion.div
                      key={blockIdx}
                      className={`h-2.5 rounded-[3px] transition-all ${
                        isBlockComplete
                          ? "bg-emerald-400 shadow-[0_0_6px_#34d399]"
                          : isBlockActive
                          ? "bg-cyan-400 animate-pulse shadow-[0_0_8px_#22d3ee]"
                          : "bg-slate-800/80 border border-slate-700/30"
                      }`}
                    />
                  );
                })}
              </div>
            </div>

            {/* Upload Progress Bar */}
            <div className="space-y-2 mb-4">
              <div className="flex items-center justify-between text-xs font-mono">
                <span className="text-slate-400">
                  {uploading || uploadProgress > 0
                    ? `Chunk: ${currentChunk} / ${totalChunks} (${(currentChunk * 5).toFixed(0)} MB / 2000 MB)`
                    : "industrial_telemetry_2024_dump.bin (2.00 GB)"}
                </span>
                <span className="font-bold text-cyan-300">{uploadProgress.toFixed(1)}%</span>
              </div>
              <div className="w-full h-3 bg-slate-950 rounded-full overflow-hidden border border-slate-800 p-[1px]">
                <motion.div
                  className="h-full bg-gradient-to-r from-indigo-500 via-cyan-400 to-emerald-400 rounded-full"
                  style={{ width: `${uploadProgress}%` }}
                />
              </div>
            </div>
          </div>

          {/* Upload Controls */}
          <div className="flex items-center gap-2 pt-2 border-t border-slate-800/80">
            {!uploading ? (
              <button
                onClick={handleStartUpload}
                className="flex-1 py-2 px-3 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-semibold flex items-center justify-center gap-1.5 transition-colors shadow-md"
              >
                <Play className="w-3.5 h-3.5 fill-current" />
                {uploadProgress === 100 ? "Re-upload 2GB File" : "Start 2GB Ingestion"}
              </button>
            ) : (
              <>
                <button
                  onClick={() => setUploadPaused(!uploadPaused)}
                  className="flex-1 py-2 px-3 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold flex items-center justify-center gap-1.5 transition-colors"
                >
                  {uploadPaused ? (
                    <>
                      <Play className="w-3.5 h-3.5 fill-current text-cyan-400" />
                      Resume Chunk Stream
                    </>
                  ) : (
                    <>
                      <Pause className="w-3.5 h-3.5 fill-current text-amber-400" />
                      Pause Worker
                    </>
                  )}
                </button>
                <button
                  onClick={() => {
                    setUploading(false);
                    setUploadProgress(0);
                    setCurrentChunk(0);
                  }}
                  className="p-2 rounded-xl bg-slate-800 text-slate-400 hover:text-white"
                  title="Reset Upload"
                >
                  <RotateCcw className="w-4 h-4" />
                </button>
              </>
            )}
          </div>
        </div>

        {/* Panel 2: Department Workflow Sign-Off */}
        <div className="bg-slate-50 dark:bg-slate-900/70 p-5 rounded-2xl border border-slate-200 dark:border-slate-800 flex flex-col justify-between shadow-sm">
          <div>
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs font-bold text-slate-800 dark:text-slate-200 flex items-center gap-1.5">
                <FileCheck2 className="w-4 h-4 text-purple-600 dark:text-purple-400" />
                Enterprise Workflow Sign-Off
              </span>
              <span
                className={`text-[10px] font-mono px-2 py-0.5 rounded border ${
                  workflowStatus === "APPROVED"
                    ? "bg-emerald-50 dark:bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 border-emerald-200 dark:border-emerald-500/30"
                    : workflowStatus === "REJECTED"
                    ? "bg-rose-50 dark:bg-rose-500/10 text-rose-700 dark:text-rose-400 border-rose-200 dark:border-rose-500/30"
                    : "bg-amber-50 dark:bg-amber-500/10 text-amber-700 dark:text-amber-400 border-amber-200 dark:border-amber-500/30"
                }`}
              >
                {workflowStatus}
              </span>
            </div>

            <p className="text-xs text-slate-600 dark:text-slate-400 mb-3">
              Multi-tiered departmental review process with token-protected actions.
            </p>

            <div className="bg-white dark:bg-slate-950/80 p-3 rounded-xl border border-slate-200 dark:border-slate-800/80 text-xs font-mono space-y-1.5 mb-4 shadow-sm">
              <div className="text-slate-600 dark:text-slate-400 flex justify-between">
                <span>Inquiry Ref:</span>
                <span className="text-slate-900 dark:text-slate-200 font-semibold">#YOK-2024-8842</span>
              </div>
              <div className="text-slate-600 dark:text-slate-400 flex justify-between">
                <span>Initiator:</span>
                <span className="text-slate-900 dark:text-slate-200 font-semibold">Industrial Cloud Ops</span>
              </div>
              <div className="text-slate-600 dark:text-slate-400 flex justify-between">
                <span>Required Sign-off:</span>
                <span className="text-purple-700 dark:text-purple-300 font-semibold">Manager or Admin</span>
              </div>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex items-center gap-2 pt-2 border-t border-slate-200 dark:border-slate-800/80">
            <button
              onClick={() => handleApproveWorkflow("APPROVED")}
              className="flex-1 py-2 px-3 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-semibold flex items-center justify-center gap-1.5 transition-colors shadow-sm cursor-pointer"
            >
              <CheckCircle2 className="w-3.5 h-3.5" />
              Approve Workflow
            </button>
            <button
              onClick={() => handleApproveWorkflow("REJECTED")}
              className="flex-1 py-2 px-3 rounded-xl bg-rose-600 hover:bg-rose-500 text-white text-xs font-semibold flex items-center justify-center gap-1.5 transition-colors shadow-sm cursor-pointer"
            >
              <XCircle className="w-3.5 h-3.5" />
              Reject
            </button>
            <button
              onClick={() => setWorkflowStatus("PENDING")}
              className="p-2 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white cursor-pointer"
              title="Reset Status"
            >
              <RotateCcw className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Permission Matrix Grid */}
      <div className="mt-4 bg-slate-50 dark:bg-slate-950/70 p-4 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm">
        <div className="text-xs font-mono font-semibold text-slate-800 dark:text-slate-300 mb-3 flex items-center gap-2">
          <Activity className="w-3.5 h-3.5 text-indigo-600 dark:text-cyan-400" />
          <span>Active Role Capabilities Matrix:</span>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2 text-xs font-mono">
          {[
            { name: "2GB Upload", active: currentRole.permissions.uploadLargeFiles },
            { name: "Approve Flow", active: currentRole.permissions.approveWorkflows },
            { name: "Delete Records", active: currentRole.permissions.deleteRecords },
            { name: "Audit Telemetry", active: currentRole.permissions.viewAuditTelemetry },
            { name: "User Admin", active: currentRole.permissions.manageUsers },
            { name: "Protected Routes", active: true },
          ].map((cap, idx) => (
            <div
              key={idx}
              className={`p-2 rounded-xl border flex items-center justify-between ${
                cap.active
                  ? "bg-emerald-50 dark:bg-emerald-500/10 border-emerald-200 dark:border-emerald-500/30 text-emerald-800 dark:text-emerald-300 font-semibold"
                  : "bg-slate-100 dark:bg-slate-900 border-slate-200 dark:border-slate-800 text-slate-500 dark:text-slate-500"
              }`}
            >
              <span>{cap.name}</span>
              {cap.active ? (
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
              ) : (
                <XCircle className="w-3.5 h-3.5 text-slate-400 dark:text-slate-600" />
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
