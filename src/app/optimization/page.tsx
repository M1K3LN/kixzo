"use client";

import {
  CheckCircle2,
  Circle,
  Loader2,
  ArrowRight,
  TrendingDown,
  FileCheck,
  Target,
  User,
  Calendar,
} from "lucide-react";
import Link from "next/link";
import { Card, CardContent } from "@/components/ui/card";
import { PhaseStatusBadge, StatusBadge, EffortBadge } from "@/components/ui/badge";
import { PageHeader } from "@/components/ui/page-header";
import { Button } from "@/components/ui/button";
import { formatCurrency } from "@/lib/format";
import { optimizationPhases, recommendationsData, computeSavingsNarrative } from "@/data/mock-data";
import type { PhaseStatus } from "@/types";

const statusDotColors: Record<PhaseStatus, string> = {
  not_started: "border-zinc-300 bg-white text-zinc-400",
  in_progress: "border-kixzo-orange-400 bg-kixzo-orange-50 text-kixzo-orange-600",
  complete: "border-kixzo-green-500 bg-kixzo-green-50 text-kixzo-green-600",
};

const statusLineColors: Record<PhaseStatus, string> = {
  not_started: "bg-zinc-200",
  in_progress: "bg-kixzo-orange-400",
  complete: "bg-kixzo-green-500",
};

const statusIcons: Record<PhaseStatus, React.ComponentType<{ className?: string }>> = {
  not_started: Circle,
  in_progress: Loader2,
  complete: CheckCircle2,
};

export default function OptimizationPage() {
  const savings = computeSavingsNarrative();

  return (
    <div className="space-y-8">
      <div>
        <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-kixzo-green-700">
          <div className="h-2 w-2 rounded-full bg-kixzo-green-500" />
          Outcomes
        </div>
        <PageHeader
          title="Optimization Plan"
          description="Phase-based execution system for Riverside USD financial optimization"
          actions={<Button variant="secondary" size="sm">Export Plan</Button>}
        />
      </div>

      {/* Progress + Savings Summary */}
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        <Card>
          <CardContent className="py-3.5">
            <p className="text-[11px] font-semibold uppercase tracking-widest text-zinc-400">Progress</p>
            <p className="mt-1 text-xl font-semibold tracking-tight text-zinc-900">{savings.optimizationProgress}%</p>
            <p className="mt-0.5 text-[11px] text-zinc-400">
              {optimizationPhases.filter((p) => p.status === "complete").length} of {optimizationPhases.length} phases
            </p>
          </CardContent>
        </Card>
        <Card className="border-kixzo-green-100 bg-kixzo-green-50/30">
          <CardContent className="py-3.5">
            <p className="text-[11px] font-semibold uppercase tracking-widest text-kixzo-green-600">Realized</p>
            <p className="mt-1 text-xl font-semibold tracking-tight text-kixzo-green-900">{formatCurrency(savings.realizedSavings)}</p>
            <p className="mt-0.5 text-[11px] text-kixzo-green-600">{savings.actionsCompleted} completed</p>
          </CardContent>
        </Card>
        <Card className="border-kixzo-orange-100 bg-kixzo-orange-50/30">
          <CardContent className="py-3.5">
            <p className="text-[11px] font-semibold uppercase tracking-widest text-kixzo-orange-600">In Progress</p>
            <p className="mt-1 text-xl font-semibold tracking-tight text-kixzo-orange-900">{formatCurrency(savings.inProgressSavings)}</p>
            <p className="mt-0.5 text-[11px] text-kixzo-orange-600">{savings.actionsInProgress} underway</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="py-3.5">
            <p className="text-[11px] font-semibold uppercase tracking-widest text-zinc-400">Remaining</p>
            <p className="mt-1 text-xl font-semibold tracking-tight text-zinc-700">{formatCurrency(savings.remainingSavings)}</p>
            <p className="mt-0.5 text-[11px] text-zinc-400">
              {savings.actionsTotal - savings.actionsCompleted - savings.actionsInProgress} not started
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Master Progress Bar */}
      <Card>
        <CardContent className="py-4">
          <div className="flex items-center justify-between text-xs">
            <span className="font-medium text-zinc-700">Overall Optimization</span>
            <span className="font-semibold tabular-nums text-zinc-900">{savings.optimizationProgress}%</span>
          </div>
          <div className="mt-2 h-2.5 rounded-full bg-zinc-100">
            <div
              className="h-2.5 rounded-full transition-all duration-500"
              style={{
                width: `${savings.optimizationProgress}%`,
                background: "linear-gradient(90deg, #2563eb 0%, #f97316 50%, #16a34a 100%)",
              }}
            />
          </div>
          <div className="mt-2 flex justify-between text-[10px] text-zinc-400">
            <span>Discovery</span>
            <span>Contract Analysis</span>
            <span>Tool Analysis</span>
            <span>Strategy</span>
            <span>Monitoring</span>
          </div>
        </CardContent>
      </Card>

      {/* Phase Timeline */}
      <div className="space-y-0">
        {optimizationPhases.map((phase, index) => {
          const StatusIcon = statusIcons[phase.status];
          const isLast = index === optimizationPhases.length - 1;

          // Get actions linked to this phase
          const linkedActions = recommendationsData.filter((r) =>
            phase.linkedActionIds.includes(r.id)
          );
          const phaseRealized = linkedActions
            .filter((r) => r.status === "completed")
            .reduce((s, r) => s + r.annualSavings, 0);

          return (
            <div key={phase.id} className="relative flex gap-6">
              {/* Timeline connector */}
              <div className="flex flex-col items-center">
                <div className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full border-2 ${statusDotColors[phase.status]}`}>
                  <StatusIcon className={`h-5 w-5 ${phase.status === "in_progress" ? "animate-spin" : ""}`} />
                </div>
                {!isLast && (
                  <div className={`w-0.5 flex-1 min-h-8 ${statusLineColors[phase.status]}`} />
                )}
              </div>

              {/* Phase Content */}
              <Card className={`mb-4 flex-1 ${
                phase.status === "in_progress" ? "border-kixzo-orange-200 ring-1 ring-kixzo-orange-100" : ""
              }`}>
                <CardContent className="p-5">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="text-xs font-semibold uppercase tracking-wider text-zinc-400">
                          Phase {phase.phase}
                        </span>
                        <PhaseStatusBadge status={phase.status} />
                      </div>
                      <h3 className="mt-1 text-base font-semibold text-zinc-900">{phase.title}</h3>
                      <p className="mt-1 text-sm text-zinc-500">{phase.description}</p>
                    </div>

                    {phase.estimatedSavings > 0 && (
                      <div className="shrink-0 text-right">
                        <p className="text-lg font-semibold tabular-nums text-kixzo-green-700">
                          {formatCurrency(phase.estimatedSavings)}
                        </p>
                        <p className="text-[11px] text-zinc-400">
                          {phaseRealized > 0
                            ? `${formatCurrency(phaseRealized)} realized`
                            : "savings identified"}
                        </p>
                      </div>
                    )}
                  </div>

                  {/* Progress */}
                  {phase.status !== "not_started" && (
                    <div className="mt-4">
                      <div className="flex items-center justify-between text-xs">
                        <span className="text-zinc-400">Completion</span>
                        <span className="font-medium tabular-nums text-zinc-600">{phase.progress}%</span>
                      </div>
                      <div className="mt-1 h-1.5 rounded-full bg-zinc-100">
                        <div
                          className={`h-1.5 rounded-full transition-all ${
                            phase.status === "complete" ? "bg-kixzo-green-500" : "bg-kixzo-orange-500"
                          }`}
                          style={{ width: `${phase.progress}%` }}
                        />
                      </div>
                    </div>
                  )}

                  {/* Linked Actions */}
                  {linkedActions.length > 0 && (
                    <div className="mt-4 space-y-2">
                      <p className="text-[11px] font-semibold uppercase tracking-widest text-zinc-400">
                        Linked Actions
                      </p>
                      {linkedActions.map((action) => (
                        <div
                          key={action.id}
                          className={`flex items-center justify-between gap-3 rounded-lg border px-3.5 py-2.5 ${
                            action.status === "completed"
                              ? "border-kixzo-green-100 bg-kixzo-green-50/30"
                              : action.status === "in_progress"
                                ? "border-kixzo-orange-100 bg-kixzo-orange-50/20"
                                : "border-zinc-100 bg-zinc-50"
                          }`}
                        >
                          <div className="min-w-0 flex-1">
                            <div className="flex items-center gap-1.5">
                              <StatusBadge status={action.status} />
                              <EffortBadge effort={action.effort} />
                            </div>
                            <p className="mt-1 text-sm font-medium text-zinc-900">{action.title}</p>
                            <div className="mt-1 flex items-center gap-3 text-[11px] text-zinc-400">
                              <span className="flex items-center gap-1">
                                <User className="h-3 w-3" />
                                {action.owner}
                              </span>
                              <span className="flex items-center gap-1">
                                <Calendar className="h-3 w-3" />
                                {action.targetDate}
                              </span>
                            </div>
                          </div>
                          <span className="shrink-0 text-sm font-semibold tabular-nums text-kixzo-green-700">
                            {formatCurrency(action.annualSavings)}
                          </span>
                        </div>
                      ))}
                    </div>
                  )}

                  {/* Outputs */}
                  {phase.status !== "not_started" && (
                    <div className="mt-4">
                      <p className="text-[11px] font-semibold uppercase tracking-widest text-zinc-400">
                        Outputs
                      </p>
                      <ul className="mt-2 space-y-1.5">
                        {phase.outputs.map((output, i) => (
                          <li key={i} className="flex items-start gap-2 text-sm">
                            {phase.status === "complete" ? (
                              <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-kixzo-green-500" />
                            ) : (
                              <ArrowRight className="mt-0.5 h-3.5 w-3.5 shrink-0 text-kixzo-orange-500" />
                            )}
                            <span className="text-zinc-600">{output}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {phase.status === "not_started" && (
                    <div className="mt-4">
                      <p className="text-[11px] font-semibold uppercase tracking-widest text-zinc-400">
                        Key Actions
                      </p>
                      <ul className="mt-2 space-y-1.5">
                        {phase.actions.map((action, i) => (
                          <li key={i} className="flex items-start gap-2 text-sm text-zinc-400">
                            <Circle className="mt-0.5 h-3.5 w-3.5 shrink-0" />
                            {action}
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </CardContent>
              </Card>
            </div>
          );
        })}
      </div>

      {/* Link to Action Plan */}
      <Card className="border-zinc-200">
        <CardContent className="flex items-center justify-between py-4">
          <div>
            <p className="text-sm font-medium text-zinc-900">
              {savings.actionsTotal - savings.actionsCompleted - savings.actionsInProgress} actions remaining
            </p>
            <p className="text-xs text-zinc-400">
              {formatCurrency(savings.remainingSavings)} in unrealized savings
            </p>
          </div>
          <Link href="/recommendations">
            <Button variant="secondary" size="sm">
              View Full Action Plan <ArrowRight className="h-3.5 w-3.5" />
            </Button>
          </Link>
        </CardContent>
      </Card>
    </div>
  );
}
