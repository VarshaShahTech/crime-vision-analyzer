"use client";

import {
  AlertOctagon,
  MapPin,
  Clock,
  Activity,
  ShieldAlert,
  CheckCircle2,
  TriangleAlert,
  FileText,
} from "lucide-react";
import type { AnalysisReport, RiskLevel } from "@/lib/types";
import ScenarioCard from "./ScenarioCard";
import clsx from "clsx";

const riskConfig: Record<RiskLevel, { label: string; color: string; bg: string; border: string }> = {
  CRITICAL: { label: "CRITICAL THREAT", color: "text-red-400",    bg: "bg-red-500/10",    border: "border-red-500/40" },
  HIGH:     { label: "HIGH RISK",       color: "text-orange-400", bg: "bg-orange-500/10", border: "border-orange-500/40" },
  MEDIUM:   { label: "MEDIUM RISK",     color: "text-amber-400",  bg: "bg-amber-500/10",  border: "border-amber-500/40" },
  LOW:      { label: "LOW RISK",        color: "text-green-400",  bg: "bg-green-500/10",  border: "border-green-500/40" },
  MINIMAL:  { label: "MINIMAL RISK",    color: "text-blue-400",   bg: "bg-blue-500/10",   border: "border-blue-500/40" },
};

interface Props {
  report: AnalysisReport;
}

export default function ReportDisplay({ report }: Props) {
  const risk = riskConfig[report.overall_risk_level] ?? riskConfig["MEDIUM"];

  return (
    <div className="space-y-5 animate-fade-in-up">
      {/* Report header */}
      <div className="flex items-start justify-between gap-3">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <FileText className="w-4 h-4 text-slate-400" />
            <span className="text-xs text-slate-400 font-mono uppercase tracking-widest">
              Forensic Analysis Report
            </span>
          </div>
          <h2 className="text-white text-lg font-semibold">Scene Assessment</h2>
        </div>

        {/* Overall risk badge */}
        <div className={clsx("flex-none px-3 py-2 rounded-xl border text-center", risk.bg, risk.border)}>
          <div className={clsx("text-xs font-mono font-bold tracking-widest", risk.color)}>
            {risk.label}
          </div>
          <div className={clsx("text-2xl font-bold mt-0.5", risk.color)}>
            {report.risk_score}
            <span className="text-sm font-normal opacity-60">/100</span>
          </div>
        </div>
      </div>

      {/* Metadata row */}
      <div className="grid grid-cols-3 gap-3">
        <MetaBadge icon={<MapPin className="w-3.5 h-3.5" />} label="Location" value={report.location_type} />
        <MetaBadge icon={<Clock className="w-3.5 h-3.5" />} label="Time Estimate" value={report.time_of_day_estimate} />
        <MetaBadge icon={<Activity className="w-3.5 h-3.5" />} label="Confidence" value={`${report.confidence}%`} />
      </div>

      {/* Risk score bar */}
      <div>
        <div className="flex justify-between text-xs text-slate-500 mb-1.5">
          <span>Risk Score</span>
          <span className={risk.color}>{report.risk_score}/100</span>
        </div>
        <div className="h-2 bg-white/5 rounded-full overflow-hidden">
          <div
            className={clsx(
              "h-full rounded-full transition-all duration-700",
              report.risk_score >= 75 ? "bg-red-500" :
              report.risk_score >= 50 ? "bg-orange-500" :
              report.risk_score >= 25 ? "bg-amber-500" : "bg-blue-500"
            )}
            style={{ width: `${report.risk_score}%` }}
          />
        </div>
      </div>

      {/* Scene description */}
      <div className="bg-bg-card rounded-xl border border-border-dim p-4">
        <div className="flex items-center gap-2 mb-2">
          <ShieldAlert className="w-4 h-4 text-slate-400" />
          <span className="text-xs font-mono text-slate-400 uppercase tracking-wider">
            Scene Description
          </span>
        </div>
        <p className="text-slate-300 text-sm leading-relaxed">{report.scene_description}</p>
      </div>

      {/* Emergency recommendation banner */}
      <div className={clsx(
        "rounded-xl border p-4 flex gap-3",
        report.overall_risk_level === "CRITICAL" || report.overall_risk_level === "HIGH"
          ? "bg-red-500/8 border-red-500/30"
          : "bg-amber-500/8 border-amber-500/30"
      )}>
        <AlertOctagon className={clsx(
          "w-5 h-5 flex-none mt-0.5",
          report.overall_risk_level === "CRITICAL" || report.overall_risk_level === "HIGH"
            ? "text-red-400"
            : "text-amber-400"
        )} />
        <div>
          <div className="text-xs font-mono text-slate-400 uppercase tracking-wider mb-1">
            Emergency Recommendation
          </div>
          <p className="text-sm text-slate-200">{report.emergency_recommendation}</p>
        </div>
      </div>

      {/* Crime Scenarios */}
      <div>
        <div className="flex items-center gap-2 mb-3">
          <TriangleAlert className="w-4 h-4 text-amber-400" />
          <h3 className="text-white font-semibold">
            Crime Scenarios
          </h3>
          <span className="ml-auto text-xs text-slate-500 font-mono">
            {report.scenarios.length} identified
          </span>
        </div>
        <div className="space-y-2">
          {report.scenarios.map((s, i) => (
            <ScenarioCard key={s.id} scenario={s} index={i} />
          ))}
        </div>
      </div>

      {/* Environmental risk factors */}
      {report.environmental_risk_factors.length > 0 && (
        <div className="bg-bg-card rounded-xl border border-border-dim p-4">
          <div className="flex items-center gap-2 mb-3">
            <TriangleAlert className="w-4 h-4 text-orange-400" />
            <span className="text-xs font-mono text-orange-400 uppercase tracking-wider">
              Environmental Risk Factors
            </span>
          </div>
          <ul className="space-y-1.5">
            {report.environmental_risk_factors.map((f, i) => (
              <li key={i} className="flex items-start gap-2 text-sm text-slate-300">
                <span className="text-orange-400 mt-0.5 flex-none font-bold">!</span>
                {f}
              </li>
            ))}
          </ul>
        </div>
      )}

      {/* Preventive measures */}
      {report.preventive_measures.length > 0 && (
        <div className="bg-bg-card rounded-xl border border-border-dim p-4">
          <div className="flex items-center gap-2 mb-3">
            <CheckCircle2 className="w-4 h-4 text-emerald-400" />
            <span className="text-xs font-mono text-emerald-400 uppercase tracking-wider">
              Preventive Measures
            </span>
          </div>
          <ul className="space-y-1.5">
            {report.preventive_measures.map((m, i) => (
              <li key={i} className="flex items-start gap-2 text-sm text-slate-300">
                <span className="text-emerald-400 mt-0.5 flex-none">✓</span>
                {m}
              </li>
            ))}
          </ul>
        </div>
      )}

      {/* Pattern indicators */}
      {report.pattern_indicators.length > 0 && (
        <div>
          <div className="text-xs font-mono text-slate-500 uppercase tracking-wider mb-2">
            Pattern Indicators
          </div>
          <div className="flex flex-wrap gap-2">
            {report.pattern_indicators.map((p, i) => (
              <span
                key={i}
                className="px-2 py-1 bg-white/5 border border-white/10 rounded-md text-xs text-slate-400"
              >
                {p}
              </span>
            ))}
          </div>
        </div>
      )}

      {/* Footer */}
      <div className="text-center pt-2 border-t border-border-dim">
        <p className="text-xs text-slate-600">
          Generated by CrimeVision AI · Azure OpenAI GPT-4o Vision · For security & training purposes only
        </p>
      </div>
    </div>
  );
}

function MetaBadge({
  icon,
  label,
  value,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
}) {
  return (
    <div className="bg-bg-card border border-border-dim rounded-lg px-3 py-2.5">
      <div className="flex items-center gap-1.5 text-slate-500 mb-1">
        {icon}
        <span className="text-xs uppercase tracking-wide">{label}</span>
      </div>
      <p className="text-slate-300 text-sm font-medium truncate">{value}</p>
    </div>
  );
}
