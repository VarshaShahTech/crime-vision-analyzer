"use client";

import { useState } from "react";
import {
  ChevronDown,
  ChevronUp,
  AlertTriangle,
  Shield,
  User,
  Target,
  Lightbulb,
} from "lucide-react";
import type { CrimeScenario, Likelihood, Severity } from "@/lib/types";
import clsx from "clsx";

const likelihoodConfig: Record<Likelihood, { color: string; bg: string; bar: string }> = {
  "HIGHLY LIKELY": { color: "text-red-400",    bg: "bg-risk-critical", bar: "bg-red-500" },
  LIKELY:          { color: "text-orange-400",  bg: "bg-risk-high",     bar: "bg-orange-500" },
  POSSIBLE:        { color: "text-amber-400",   bg: "bg-risk-medium",   bar: "bg-amber-500" },
  UNLIKELY:        { color: "text-blue-400",    bg: "bg-risk-minimal",  bar: "bg-blue-500" },
};

const severityBadge: Record<Severity, string> = {
  CRITICAL: "bg-red-500/20 text-red-300 border-red-500/30",
  SERIOUS:  "bg-orange-500/20 text-orange-300 border-orange-500/30",
  MODERATE: "bg-amber-500/20 text-amber-300 border-amber-500/30",
  MINOR:    "bg-blue-500/20 text-blue-300 border-blue-500/30",
};

interface Props {
  scenario: CrimeScenario;
  index: number;
}

export default function ScenarioCard({ scenario, index }: Props) {
  const [expanded, setExpanded] = useState(index === 0);
  const cfg = likelihoodConfig[scenario.likelihood] ?? likelihoodConfig["POSSIBLE"];

  return (
    <div
      className={clsx(
        "rounded-xl border transition-all duration-200",
        cfg.bg
      )}
      style={{ animationDelay: `${index * 60}ms` }}
    >
      {/* Header */}
      <button
        onClick={() => setExpanded((p) => !p)}
        className="w-full text-left px-4 py-3.5 flex items-start gap-3"
      >
        {/* Rank badge */}
        <span className="flex-none mt-0.5 w-6 h-6 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-xs text-slate-400 font-mono">
          {index + 1}
        </span>

        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 flex-wrap">
            <span className="font-semibold text-white text-sm">
              {scenario.crime_type}
            </span>
            <span className={clsx("text-xs px-2 py-0.5 rounded-full border font-mono", severityBadge[scenario.severity])}>
              {scenario.severity}
            </span>
          </div>
          <div className="flex items-center gap-2 mt-1">
            <span className="text-xs text-slate-400">{scenario.category}</span>
            <span className="text-slate-600">·</span>
            <span className={clsx("text-xs font-mono font-semibold", cfg.color)}>
              {scenario.likelihood_percentage}% — {scenario.likelihood}
            </span>
          </div>

          {/* Likelihood bar */}
          <div className="mt-2 h-1 bg-white/5 rounded-full overflow-hidden">
            <div
              className={clsx("h-full rounded-full transition-all", cfg.bar)}
              style={{ width: `${scenario.likelihood_percentage}%` }}
            />
          </div>
        </div>

        <span className="flex-none text-slate-500 mt-0.5">
          {expanded ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
        </span>
      </button>

      {/* Expanded content */}
      {expanded && (
        <div className="px-4 pb-4 space-y-3 border-t border-white/5 pt-3">
          {/* Description */}
          <p className="text-slate-300 text-sm leading-relaxed">
            {scenario.description}
          </p>

          {/* Evidence */}
          <div>
            <div className="flex items-center gap-1.5 mb-2">
              <AlertTriangle className="w-3.5 h-3.5 text-amber-400" />
              <span className="text-xs text-amber-400 font-mono uppercase tracking-wider">
                Visual Evidence
              </span>
            </div>
            <ul className="space-y-1">
              {scenario.evidence.map((e, i) => (
                <li key={i} className="flex items-start gap-2 text-sm text-slate-400">
                  <span className="text-amber-500 mt-0.5 flex-none">›</span>
                  {e}
                </li>
              ))}
            </ul>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {/* Perpetrator */}
            <div className="bg-white/3 rounded-lg p-3">
              <div className="flex items-center gap-1.5 mb-1.5">
                <User className="w-3.5 h-3.5 text-slate-400" />
                <span className="text-xs text-slate-400 font-mono uppercase">Perpetrator</span>
              </div>
              <p className="text-sm text-slate-300">{scenario.perpetrator_profile}</p>
            </div>

            {/* Victim */}
            <div className="bg-white/3 rounded-lg p-3">
              <div className="flex items-center gap-1.5 mb-1.5">
                <Target className="w-3.5 h-3.5 text-slate-400" />
                <span className="text-xs text-slate-400 font-mono uppercase">Vulnerability</span>
              </div>
              <p className="text-sm text-slate-300">{scenario.victim_vulnerability}</p>
            </div>
          </div>

          {/* Recommendation */}
          <div className="bg-emerald-500/5 border border-emerald-500/20 rounded-lg p-3 flex gap-2">
            <Lightbulb className="w-4 h-4 text-emerald-400 flex-none mt-0.5" />
            <div>
              <span className="text-xs text-emerald-400 font-mono uppercase tracking-wider">
                Recommended Action
              </span>
              <p className="text-sm text-slate-300 mt-0.5">{scenario.recommended_action}</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
