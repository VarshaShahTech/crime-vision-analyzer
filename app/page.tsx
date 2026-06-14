"use client";

import { useState } from "react";
import { Eye, Shield, Zap, Loader2, RotateCcw, Download } from "lucide-react";
import ImageUploader from "@/components/ImageUploader";
import ReportDisplay from "@/components/ReportDisplay";
import type { AnalysisReport } from "@/lib/types";

type AppState = "idle" | "ready" | "analyzing" | "done" | "error";

export default function HomePage() {
  const [state, setState] = useState<AppState>("idle");
  const [imageBase64, setImageBase64] = useState<string | null>(null);
  const [mimeType, setMimeType] = useState<string>("image/jpeg");
  const [preview, setPreview] = useState<string | null>(null);
  const [report, setReport] = useState<AnalysisReport | null>(null);
  const [errorMsg, setErrorMsg] = useState<string>("");

  const handleImageSelect = (b64: string, mime: string, prev: string) => {
    setImageBase64(b64);
    setMimeType(mime);
    setPreview(prev);
    setReport(null);
    setState("ready");
  };

  const handleClear = () => {
    setImageBase64(null);
    setPreview(null);
    setReport(null);
    setState("idle");
  };

  const handleAnalyze = async () => {
    if (!imageBase64) return;
    setState("analyzing");
    setErrorMsg("");

    try {
      const res = await fetch("/api/analyze", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ imageBase64, mimeType }),
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.error ?? "Analysis failed");

      setReport(data.report);
      setState("done");
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : "Unknown error");
      setState("error");
    }
  };

  const handleReset = () => {
    handleClear();
  };

  const handleDownload = () => {
    if (!report) return;
    const blob = new Blob([JSON.stringify(report, null, 2)], {
      type: "application/json",
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `crimevision-report-${Date.now()}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="min-h-screen bg-bg-primary">
      {/* Background grid */}
      <div
        className="fixed inset-0 opacity-[0.03] pointer-events-none"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.5) 1px, transparent 1px)",
          backgroundSize: "60px 60px",
        }}
      />

      {/* Header */}
      <header className="sticky top-0 z-50 border-b border-border-dim bg-bg-primary/80 backdrop-blur-xl">
        <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-3">
            {/* Logo */}
            <div className="relative w-9 h-9 flex items-center justify-center">
              <div className="absolute inset-0 rounded-xl bg-gradient-to-br from-red-600/30 to-amber-600/20 border border-red-500/30" />
              <Eye className="w-5 h-5 text-red-400 relative z-10" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="font-bold text-white tracking-tight">CrimeVision</span>
                <span className="px-1.5 py-0.5 rounded text-[10px] bg-amber-500/20 text-amber-400 font-mono border border-amber-500/30">
                  AI
                </span>
              </div>
              <p className="text-xs text-slate-500 -mt-0.5">Scene Threat Analyzer</p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="hidden sm:flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-white/4 border border-white/8">
              <Zap className="w-3 h-3 text-amber-400" />
              <span className="text-xs text-slate-400">Azure OpenAI GPT-4o Vision</span>
            </div>
            {state === "done" && (
              <button
                onClick={handleDownload}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-border-dim text-slate-400 hover:text-white hover:border-slate-500 text-sm transition-colors"
              >
                <Download className="w-3.5 h-3.5" />
                Export
              </button>
            )}
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 py-8">
        {/* Hero line */}
        {state === "idle" && (
          <div className="text-center mb-10">
            <h1 className="text-3xl sm:text-4xl font-bold text-white mb-3">
              Crime Scene{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-400 to-amber-400">
                Threat Analysis
              </span>
            </h1>
            <p className="text-slate-400 max-w-xl mx-auto">
              Upload any scene image and our AI forensic analyst will identify every possible crime
              scenario, assess risk levels, and generate a comprehensive threat report.
            </p>
          </div>
        )}

        <div className={`grid gap-8 ${state === "done" ? "lg:grid-cols-2" : "max-w-2xl mx-auto"}`}>
          {/* Left panel — upload + controls */}
          <div className="space-y-4">
            <ImageUploader
              onImageSelect={handleImageSelect}
              onClear={handleClear}
              preview={preview}
              isAnalyzing={state === "analyzing"}
            />

            {/* Analyze button */}
            {(state === "ready" || state === "error") && (
              <button
                onClick={handleAnalyze}
                className="w-full flex items-center justify-center gap-2 py-3.5 rounded-xl font-semibold text-sm transition-all bg-gradient-to-r from-red-600 to-amber-600 hover:from-red-500 hover:to-amber-500 text-white shadow-lg hover:shadow-amber-500/20 active:scale-[0.98]"
              >
                <Shield className="w-4 h-4" />
                Analyze Crime Scenarios
              </button>
            )}

            {/* Loading state */}
            {state === "analyzing" && (
              <div className="rounded-xl border border-amber-500/30 bg-amber-500/5 p-4">
                <div className="flex items-center gap-3 mb-3">
                  <Loader2 className="w-4 h-4 text-amber-400 animate-spin" />
                  <span className="text-amber-400 font-mono text-sm">
                    Running forensic analysis...
                  </span>
                </div>
                <div className="h-1 bg-white/5 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-gradient-to-r from-amber-500 to-red-500 rounded-full"
                    style={{
                      width: "60%",
                      animation: "progress-bar 3s ease-in-out infinite alternate",
                    }}
                  />
                </div>
                <p className="text-xs text-slate-500 mt-2">
                  GPT-4o Vision is scanning the scene for threat indicators...
                </p>
              </div>
            )}

            {/* Error state */}
            {state === "error" && errorMsg && (
              <div className="rounded-xl border border-red-500/30 bg-red-500/8 p-4">
                <p className="text-red-400 text-sm font-mono">{errorMsg}</p>
                <p className="text-slate-500 text-xs mt-1">
                  Ensure your .env.local is configured with valid Azure OpenAI credentials.
                </p>
              </div>
            )}

            {/* Reset button when done */}
            {state === "done" && (
              <button
                onClick={handleReset}
                className="w-full flex items-center justify-center gap-2 py-3 rounded-xl font-medium text-sm border border-border-dim text-slate-400 hover:text-white hover:border-slate-500 transition-colors"
              >
                <RotateCcw className="w-4 h-4" />
                Analyze Another Scene
              </button>
            )}

            {/* Quick stats when done */}
            {state === "done" && report && (
              <div className="grid grid-cols-3 gap-2 pt-1">
                <StatBox label="Scenarios" value={String(report.scenarios.length)} />
                <StatBox label="Risk Score" value={`${report.risk_score}/100`} />
                <StatBox label="Confidence" value={`${report.confidence}%`} />
              </div>
            )}
          </div>

          {/* Right panel — report */}
          {state === "done" && report && (
            <div className="overflow-y-auto max-h-[calc(100vh-8rem)] pr-1">
              <ReportDisplay report={report} />
            </div>
          )}
        </div>

        {/* Features row when idle */}
        {state === "idle" && (
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-10 max-w-2xl mx-auto">
            <FeatureCard
              icon="🔍"
              title="Endless Scenarios"
              desc="AI explores every possible crime that could occur in the scene"
            />
            <FeatureCard
              icon="📊"
              title="Risk Scoring"
              desc="Likelihood percentages and severity ratings for each scenario"
            />
            <FeatureCard
              icon="📋"
              title="Full Report"
              desc="Evidence, perpetrator profiles, prevention measures & more"
            />
          </div>
        )}
      </main>
    </div>
  );
}

function StatBox({ label, value }: { label: string; value: string }) {
  return (
    <div className="bg-bg-card border border-border-dim rounded-lg px-3 py-2 text-center">
      <div className="text-white font-bold text-lg">{value}</div>
      <div className="text-slate-500 text-xs">{label}</div>
    </div>
  );
}

function FeatureCard({
  icon,
  title,
  desc,
}: {
  icon: string;
  title: string;
  desc: string;
}) {
  return (
    <div className="bg-bg-card border border-border-dim rounded-xl p-4 text-center">
      <div className="text-2xl mb-2">{icon}</div>
      <div className="text-white text-sm font-semibold mb-1">{title}</div>
      <div className="text-slate-500 text-xs leading-relaxed">{desc}</div>
    </div>
  );
}
