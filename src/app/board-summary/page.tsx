"use client";

import {
  DollarSign, TrendingDown, CheckCircle2, Loader2, Clock,
  ArrowRight, Target, Building2,
} from "lucide-react";
import Link from "next/link";
import { Card, CardContent } from "@/components/ui/card";
import { PageHeader } from "@/components/ui/page-header";
import { PhaseStatusBadge, EffortBadge, PriorityBadge, RiskBadge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { formatCurrency } from "@/lib/format";
import {
  computeSavingsNarrative, dashboardMetrics,
  optimizationPhases, recommendationsData, findingsData,
} from "@/data/mock-data";

export default function BoardSummaryPage() {
  const savings = computeSavingsNarrative();
  const totalThreeYear = recommendationsData.reduce((s, r) => s + r.threeYearImpact, 0);
  const topActions = [...recommendationsData]
    .sort((a, b) => b.annualSavings - a.annualSavings)
    .slice(0, 3);
  const highConfidenceFindings = findingsData.filter((f) => f.confidenceLevel === "high").length;

  return (
    <div className="mx-auto max-w-4xl space-y-10 print:max-w-none print:space-y-6">
      {/* Header */}
      <div className="text-center">
        <div className="flex justify-center">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-kixzo-orange-500">
            <span className="text-lg font-bold text-white">K</span>
          </div>
        </div>
        <h1 className="mt-4 text-2xl font-semibold tracking-tight text-zinc-900">
          Financial Optimization Summary
        </h1>
        <p className="mt-1 text-sm text-zinc-500">
          Riverside Unified School District &middot; FY2025 &middot; Prepared by Kixzo
        </p>
        <p className="mt-0.5 text-xs text-zinc-400">
          Board-ready overview of optimization progress and financial impact
        </p>
      </div>

      {/* Key Financial Metrics */}
      <div>
        <h2 className="text-xs font-semibold uppercase tracking-widest text-zinc-400">Financial Overview</h2>
        <div className="mt-3 grid grid-cols-2 gap-3 sm:grid-cols-4">
          <Card className="border-kixzo-blue-100 bg-kixzo-blue-50/30">
            <CardContent className="py-4 text-center">
              <DollarSign className="mx-auto h-5 w-5 text-kixzo-blue-500" />
              <p className="mt-2 text-2xl font-semibold tracking-tight text-kixzo-blue-900">{formatCurrency(savings.totalSpend)}</p>
              <p className="mt-0.5 text-xs text-kixzo-blue-600">Total Annual Spend</p>
            </CardContent>
          </Card>
          <Card className="border-kixzo-green-100 bg-kixzo-green-50/30">
            <CardContent className="py-4 text-center">
              <TrendingDown className="mx-auto h-5 w-5 text-kixzo-green-500" />
              <p className="mt-2 text-2xl font-semibold tracking-tight text-kixzo-green-900">{formatCurrency(savings.potentialSavings)}</p>
              <p className="mt-0.5 text-xs text-kixzo-green-600">Potential Annual Savings</p>
            </CardContent>
          </Card>
          <Card className="border-kixzo-green-100 bg-kixzo-green-50/50">
            <CardContent className="py-4 text-center">
              <CheckCircle2 className="mx-auto h-5 w-5 text-kixzo-green-600" />
              <p className="mt-2 text-2xl font-semibold tracking-tight text-kixzo-green-900">{formatCurrency(savings.realizedSavings)}</p>
              <p className="mt-0.5 text-xs text-kixzo-green-600">Realized Savings</p>
            </CardContent>
          </Card>
          <Card className="border-kixzo-green-100 bg-kixzo-green-50/20">
            <CardContent className="py-4 text-center">
              <Target className="mx-auto h-5 w-5 text-kixzo-green-600" />
              <p className="mt-2 text-2xl font-semibold tracking-tight text-kixzo-green-900">{formatCurrency(totalThreeYear)}</p>
              <p className="mt-0.5 text-xs text-kixzo-green-600">3-Year Projected Impact</p>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Savings Breakdown */}
      <Card>
        <CardContent className="py-5">
          <h2 className="text-xs font-semibold uppercase tracking-widest text-zinc-400">Savings Progress</h2>
          <div className="mt-4 space-y-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 text-kixzo-green-500" />
                <span className="text-sm text-zinc-700">Realized Savings</span>
              </div>
              <div className="flex items-center gap-3">
                <div className="h-2 w-32 rounded-full bg-zinc-100">
                  <div className="h-2 rounded-full bg-kixzo-green-500" style={{ width: `${(savings.realizedSavings / savings.potentialSavings) * 100}%` }} />
                </div>
                <span className="text-sm font-semibold tabular-nums text-kixzo-green-700">{formatCurrency(savings.realizedSavings)}</span>
              </div>
            </div>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Loader2 className="h-4 w-4 text-kixzo-orange-500" />
                <span className="text-sm text-zinc-700">In Progress</span>
              </div>
              <div className="flex items-center gap-3">
                <div className="h-2 w-32 rounded-full bg-zinc-100">
                  <div className="h-2 rounded-full bg-kixzo-orange-500" style={{ width: `${(savings.inProgressSavings / savings.potentialSavings) * 100}%` }} />
                </div>
                <span className="text-sm font-semibold tabular-nums text-kixzo-orange-700">{formatCurrency(savings.inProgressSavings)}</span>
              </div>
            </div>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Clock className="h-4 w-4 text-zinc-400" />
                <span className="text-sm text-zinc-700">Not Yet Started</span>
              </div>
              <div className="flex items-center gap-3">
                <div className="h-2 w-32 rounded-full bg-zinc-100">
                  <div className="h-2 rounded-full bg-zinc-300" style={{ width: `${(savings.remainingSavings / savings.potentialSavings) * 100}%` }} />
                </div>
                <span className="text-sm font-semibold tabular-nums text-zinc-600">{formatCurrency(savings.remainingSavings)}</span>
              </div>
            </div>
          </div>
          <div className="mt-4 flex items-center justify-between border-t border-zinc-100 pt-3 text-xs text-zinc-400">
            <span>{savings.actionsCompleted} of {savings.actionsTotal} actions completed</span>
            <span>{highConfidenceFindings} of {findingsData.length} findings at high confidence</span>
          </div>
        </CardContent>
      </Card>

      {/* Top 3 Actions */}
      <div>
        <h2 className="text-xs font-semibold uppercase tracking-widest text-zinc-400">Highest-Impact Actions</h2>
        <div className="mt-3 space-y-3">
          {topActions.map((action, i) => (
            <Card key={action.id}>
              <CardContent className="flex items-start gap-4 py-4">
                <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-zinc-100 text-sm font-semibold text-zinc-500">
                  {i + 1}
                </div>
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-1.5">
                    <PriorityBadge priority={action.priority} />
                    <EffortBadge effort={action.effort} />
                    <RiskBadge risk={action.risk} />
                  </div>
                  <h3 className="mt-1.5 text-sm font-medium text-zinc-900">{action.title}</h3>
                  <p className="mt-1 text-xs text-zinc-500">{action.impact}</p>
                  <div className="mt-2 flex items-center gap-3 text-xs text-zinc-400">
                    <span>Owner: {action.owner}</span>
                    <span>Due: {action.targetDate}</span>
                    <span className="font-medium text-zinc-600">
                      {action.status === "completed" ? "Completed" : action.status === "in_progress" ? "In Progress" : "Not Started"}
                    </span>
                  </div>
                </div>
                <div className="shrink-0 text-right">
                  <p className="text-lg font-semibold tabular-nums text-kixzo-green-700">{formatCurrency(action.annualSavings)}</p>
                  <p className="text-[11px] text-zinc-400">per year</p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>

      {/* Optimization Plan Progress */}
      <div>
        <h2 className="text-xs font-semibold uppercase tracking-widest text-zinc-400">Optimization Plan Progress</h2>
        <Card className="mt-3">
          <CardContent className="py-4">
            {/* Progress bar */}
            <div className="flex items-center justify-between text-xs">
              <span className="font-medium text-zinc-700">Overall: {savings.optimizationProgress}%</span>
            </div>
            <div className="mt-2 h-2.5 rounded-full bg-zinc-100">
              <div className="h-2.5 rounded-full" style={{ width: `${savings.optimizationProgress}%`, background: "linear-gradient(90deg, #2563eb 0%, #f97316 50%, #16a34a 100%)" }} />
            </div>

            {/* Phases */}
            <div className="mt-4 divide-y divide-zinc-50">
              {optimizationPhases.map((phase) => (
                <div key={phase.id} className="flex items-center justify-between py-2.5">
                  <div className="flex items-center gap-3">
                    <span className="w-4 text-xs tabular-nums text-zinc-300">{phase.phase}</span>
                    <span className="text-sm text-zinc-700">{phase.title}</span>
                  </div>
                  <div className="flex items-center gap-3">
                    {phase.estimatedSavings > 0 && (
                      <span className="text-xs font-medium tabular-nums text-kixzo-green-700">{formatCurrency(phase.estimatedSavings)}</span>
                    )}
                    <PhaseStatusBadge status={phase.status} />
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* District Context */}
      <Card className="border-zinc-200 bg-zinc-50">
        <CardContent className="py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Building2 className="h-4 w-4 text-zinc-400" />
              <div>
                <p className="text-sm font-medium text-zinc-700">Riverside Unified School District</p>
                <p className="text-xs text-zinc-400">12 schools &middot; 187 vendors &middot; 47 software tools &middot; FY2025</p>
              </div>
            </div>
            <p className="text-xs text-zinc-400">Analysis powered by Kixzo</p>
          </div>
        </CardContent>
      </Card>

      {/* Print / Navigation */}
      <div className="flex justify-center gap-3 print:hidden">
        <Button variant="secondary" size="sm" onClick={() => window.print()}>
          Print Summary
        </Button>
        <Link href="/dashboard">
          <Button variant="secondary" size="sm">
            Back to Dashboard <ArrowRight className="h-3.5 w-3.5" />
          </Button>
        </Link>
      </div>
    </div>
  );
}
