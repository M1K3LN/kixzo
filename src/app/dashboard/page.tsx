"use client";

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import {
  DollarSign,
  TrendingDown,
  CheckCircle2,
  Loader2,
  ArrowRight,
  Package,
  EyeOff,
  HelpCircle,
  Target,
  UserX,
} from "lucide-react";
import Link from "next/link";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { StatCard } from "@/components/ui/stat-card";
import { PhaseStatusBadge, EffortBadge, PriorityBadge } from "@/components/ui/badge";
import { PageHeader } from "@/components/ui/page-header";
import { formatCurrency, formatCompactCurrency } from "@/lib/format";
import {
  dashboardMetrics,
  computeSavingsNarrative,
  optimizationPhases,
  recommendationsData,
  seatOverallocations,
  totalLicenseWaste,
} from "@/data/mock-data";

export default function DashboardPage() {
  const savings = computeSavingsNarrative();

  // Find the next recommended action (first not_started by highest priority)
  const priorityOrder = { high: 0, medium: 1, low: 2 };
  const nextAction = [...recommendationsData]
    .filter((r) => r.status === "not_started")
    .sort((a, b) => priorityOrder[a.priority] - priorityOrder[b.priority])[0];

  // Current active phase
  const activePhase = optimizationPhases.find((p) => p.status === "in_progress");

  return (
    <div className="space-y-8">
      <PageHeader
        title="Overview"
        description="Riverside Unified School District — FY2025 Optimization Progress"
      />

      {/* ── Savings Narrative ─────────────────────────────────────────── */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <Card className="border-kixzo-blue-100 bg-kixzo-blue-50/30">
          <CardContent className="py-4">
            <p className="text-[11px] font-semibold uppercase tracking-widest text-kixzo-blue-600">Total Spend</p>
            <p className="mt-1 text-2xl font-semibold tracking-tight text-kixzo-blue-900">
              {formatCurrency(savings.totalSpend)}
            </p>
            <p className="mt-0.5 text-xs text-kixzo-blue-600">FY2025 year-to-date</p>
          </CardContent>
        </Card>

        <Card className="border-kixzo-green-100 bg-kixzo-green-50/30">
          <CardContent className="py-4">
            <p className="text-[11px] font-semibold uppercase tracking-widest text-kixzo-green-600">Potential Savings</p>
            <p className="mt-1 text-2xl font-semibold tracking-tight text-kixzo-green-900">
              {formatCurrency(savings.potentialSavings)}
            </p>
            <p className="mt-0.5 text-xs text-kixzo-green-600">Across {savings.actionsTotal} actions</p>
          </CardContent>
        </Card>

        <Card className="border-kixzo-green-100 bg-kixzo-green-50/50">
          <CardContent className="py-4">
            <p className="text-[11px] font-semibold uppercase tracking-widest text-kixzo-green-700">Realized Savings</p>
            <p className="mt-1 text-2xl font-semibold tracking-tight text-kixzo-green-900">
              {formatCurrency(savings.realizedSavings)}
            </p>
            <p className="mt-0.5 text-xs text-kixzo-green-600">
              {savings.actionsCompleted} action{savings.actionsCompleted !== 1 ? "s" : ""} completed
            </p>
          </CardContent>
        </Card>

        <Card className="border-kixzo-orange-100 bg-kixzo-orange-50/30">
          <CardContent className="py-4">
            <p className="text-[11px] font-semibold uppercase tracking-widest text-kixzo-orange-600">In Progress</p>
            <p className="mt-1 text-2xl font-semibold tracking-tight text-kixzo-orange-900">
              {formatCurrency(savings.inProgressSavings)}
            </p>
            <p className="mt-0.5 text-xs text-kixzo-orange-600">
              {savings.actionsInProgress} action{savings.actionsInProgress !== 1 ? "s" : ""} underway
            </p>
          </CardContent>
        </Card>
      </div>

      {/* ── License Waste Alert ────────────────────────────────────────── */}
      {seatOverallocations.length > 0 && (
        <Card className="border-red-100 bg-red-50/30">
          <CardContent className="flex items-center justify-between py-4">
            <div className="flex items-center gap-3">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-red-100">
                <UserX className="h-4 w-4 text-red-600" />
              </div>
              <div>
                <p className="text-sm font-semibold text-red-900">
                  License Waste Detected: {formatCurrency(totalLicenseWaste)}/yr
                </p>
                <p className="text-xs text-red-600">
                  {seatOverallocations.length} vendor{seatOverallocations.length !== 1 ? "s" : ""} with more seats purchased than employees in the district
                </p>
              </div>
            </div>
            <Link
              href="/findings"
              className="flex items-center gap-1 text-xs font-medium text-red-600 hover:text-red-700"
            >
              View findings <ArrowRight className="h-3 w-3" />
            </Link>
          </CardContent>
        </Card>
      )}

      {/* ── Optimization Progress ─────────────────────────────────────── */}
      <Card>
        <CardContent className="py-5">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-kixzo-orange-50">
                <Target className="h-4 w-4 text-kixzo-orange-600" />
              </div>
              <div>
                <p className="text-sm font-semibold text-zinc-900">Optimization Progress</p>
                <p className="text-xs text-zinc-400">
                  {savings.actionsCompleted} of {savings.actionsTotal} actions completed
                </p>
              </div>
            </div>
            <Link
              href="/optimization"
              className="flex items-center gap-1 text-xs font-medium text-kixzo-orange-600 hover:text-kixzo-orange-700"
            >
              View full plan <ArrowRight className="h-3 w-3" />
            </Link>
          </div>

          {/* Progress bar */}
          <div className="mt-4 h-2 rounded-full bg-zinc-100">
            <div
              className="h-2 rounded-full transition-all duration-500"
              style={{
                width: `${savings.optimizationProgress}%`,
                background: "linear-gradient(90deg, #2563eb 0%, #f97316 50%, #16a34a 100%)",
              }}
            />
          </div>

          {/* Phase indicators */}
          <div className="mt-3 flex gap-2">
            {optimizationPhases.map((phase) => (
              <div
                key={phase.id}
                className="flex flex-1 items-center gap-1.5 rounded-lg border border-zinc-100 px-2.5 py-2"
              >
                {phase.status === "complete" ? (
                  <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-kixzo-green-500" />
                ) : phase.status === "in_progress" ? (
                  <Loader2 className="h-3.5 w-3.5 shrink-0 animate-spin text-kixzo-orange-500" />
                ) : (
                  <div className="h-3.5 w-3.5 shrink-0 rounded-full border-2 border-zinc-200" />
                )}
                <span className="truncate text-[11px] font-medium text-zinc-600">
                  {phase.title}
                </span>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* ── Next Recommended Step + Current Phase ─────────────────────── */}
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        {/* Next Step */}
        {nextAction && (
          <Card className="border-kixzo-orange-100">
            <CardContent className="py-5">
              <p className="text-[11px] font-semibold uppercase tracking-widest text-kixzo-orange-600">
                Next Recommended Step
              </p>
              <h3 className="mt-2 text-sm font-semibold text-zinc-900">{nextAction.title}</h3>
              <p className="mt-1 text-sm text-zinc-500">{nextAction.nextStep}</p>
              <div className="mt-3 flex items-center gap-3">
                <div className="flex items-center gap-1.5">
                  <PriorityBadge priority={nextAction.priority} />
                  <EffortBadge effort={nextAction.effort} />
                </div>
                <span className="text-sm font-semibold tabular-nums text-kixzo-green-700">
                  {formatCurrency(nextAction.annualSavings)}/yr
                </span>
              </div>
              <div className="mt-3 flex items-center justify-between">
                <span className="text-xs text-zinc-400">
                  Owner: {nextAction.owner} &middot; Due {nextAction.targetDate}
                </span>
                <Link
                  href="/recommendations"
                  className="flex items-center gap-1 text-xs font-medium text-kixzo-orange-600 hover:text-kixzo-orange-700"
                >
                  View action plan <ArrowRight className="h-3 w-3" />
                </Link>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Active Phase */}
        {activePhase && (
          <Card>
            <CardContent className="py-5">
              <div className="flex items-center justify-between">
                <p className="text-[11px] font-semibold uppercase tracking-widest text-zinc-400">
                  Active Phase
                </p>
                <PhaseStatusBadge status={activePhase.status} />
              </div>
              <h3 className="mt-2 text-sm font-semibold text-zinc-900">
                Phase {activePhase.phase}: {activePhase.title}
              </h3>
              <p className="mt-1 text-xs text-zinc-500">{activePhase.description}</p>
              <div className="mt-3">
                <div className="flex items-center justify-between text-xs">
                  <span className="text-zinc-400">Completion</span>
                  <span className="font-medium tabular-nums text-zinc-600">{activePhase.progress}%</span>
                </div>
                <div className="mt-1 h-1.5 rounded-full bg-zinc-100">
                  <div
                    className="h-1.5 rounded-full bg-kixzo-orange-500"
                    style={{ width: `${activePhase.progress}%` }}
                  />
                </div>
              </div>
              <div className="mt-3 flex justify-end">
                <Link
                  href="/optimization"
                  className="flex items-center gap-1 text-xs font-medium text-zinc-400 hover:text-zinc-600"
                >
                  View phases <ArrowRight className="h-3 w-3" />
                </Link>
              </div>
            </CardContent>
          </Card>
        )}
      </div>

      {/* ── Current State Baseline ────────────────────────────────────── */}
      <div>
        <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-kixzo-blue-600">
          <div className="h-2 w-2 rounded-full bg-kixzo-blue-500" />
          Baseline
        </div>
        <div className="mt-3 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
          <StatCard label="Active Vendors" value={dashboardMetrics.vendorCount.toString()} icon={DollarSign} accent="bg-kixzo-blue-600" />
          <StatCard label="Licensed Tools" value={dashboardMetrics.toolCount.toString()} icon={Package} accent="bg-kixzo-blue-600" />
          <StatCard label="Underutilized" value={dashboardMetrics.underutilizedTools.toString()} detail={`of ${dashboardMetrics.toolCount} tools`} icon={EyeOff} accent="bg-amber-500" />
          <StatCard label="Unknown ROI" value={dashboardMetrics.unknownROI.toString()} detail={`of ${dashboardMetrics.toolCount} tools`} icon={HelpCircle} accent="bg-amber-500" />
          <StatCard label="Findings" value={dashboardMetrics.findingsCount.toString()} detail="Identified by Kixzo" icon={TrendingDown} accent="bg-kixzo-orange-500" />
        </div>
      </div>

      {/* ── Spend Trend ──────────────────────────────────────────────── */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>Monthly Expenditures — FY2025</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-56">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={dashboardMetrics.monthlySpend} barSize={24}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#f4f4f5" vertical={false} />
                  <XAxis dataKey="month" tick={{ fontSize: 11, fill: "#a1a1aa" }} axisLine={false} tickLine={false} />
                  <YAxis tick={{ fontSize: 11, fill: "#a1a1aa" }} tickFormatter={(v) => formatCompactCurrency(v)} axisLine={false} tickLine={false} width={48} />
                  <Tooltip
                    formatter={(value) => [formatCurrency(Number(value)), "Spend"]}
                    contentStyle={{ borderRadius: 8, border: "1px solid #e4e4e7", boxShadow: "0 1px 3px rgba(0,0,0,0.08)", fontSize: 13 }}
                  />
                  <Bar dataKey="amount" fill="#2563eb" radius={[3, 3, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle>Top Vendors</CardTitle>
            <Link href="/vendors" className="text-xs font-medium text-zinc-400 hover:text-zinc-600">
              All <ArrowRight className="ml-0.5 inline h-3 w-3" />
            </Link>
          </CardHeader>
          <CardContent>
            <div className="space-y-2.5">
              {dashboardMetrics.topVendors.slice(0, 6).map((vendor, i) => (
                <div key={vendor.name} className="flex items-center gap-2.5">
                  <span className="w-4 text-[11px] tabular-nums text-zinc-300">{i + 1}</span>
                  <span className="min-w-0 flex-1 truncate text-xs text-zinc-600">{vendor.name}</span>
                  <span className="text-xs font-medium tabular-nums text-zinc-900">
                    {formatCurrency(vendor.amount)}
                  </span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
