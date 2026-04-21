"use client";

import { useState } from "react";
import {
  CheckCircle2, Clock, ArrowRight, TrendingDown, Target, XCircle,
  Trash2, Layers, Zap, ToggleRight, User, Calendar, Link2,
} from "lucide-react";
import Link from "next/link";
import { Card, CardContent } from "@/components/ui/card";
import { PriorityBadge, EffortBadge, StatusBadge, RiskBadge, ActionTypeBadge } from "@/components/ui/badge";
import { PageHeader } from "@/components/ui/page-header";
import { Button } from "@/components/ui/button";
import { formatCurrency } from "@/lib/format";
import { recommendationsData, computeSavingsNarrative, optimizationPhases, findingsData } from "@/data/mock-data";
import type { RecommendationStatus, ActionGroup } from "@/types";

const groupConfig: Record<ActionGroup, { title: string; description: string; icon: React.ComponentType<{ className?: string }>; accent: string }> = {
  eliminate_waste: { title: "Eliminate Waste", description: "Remove overcharges, unnecessary spend, and unauthorized purchasing patterns", icon: Trash2, accent: "text-red-600" },
  consolidate_tools: { title: "Consolidate Tools", description: "Reduce redundant software and services by standardizing on fewer platforms", icon: Layers, accent: "text-kixzo-orange-600" },
  activate_existing: { title: "Activate Existing Tools", description: "Increase adoption of tools you already pay for, or right-size to actual usage", icon: ToggleRight, accent: "text-kixzo-blue-600" },
  improve_roi: { title: "Improve ROI", description: "Measure and improve the return on your technology and service investments", icon: Zap, accent: "text-kixzo-green-600" },
};

const groupOrder: ActionGroup[] = ["eliminate_waste", "consolidate_tools", "activate_existing", "improve_roi"];

const statusIcons: Record<RecommendationStatus, React.ComponentType<{ className?: string }>> = {
  not_started: Clock, in_progress: Target, completed: CheckCircle2, dismissed: XCircle,
};

export default function RecommendationsPage() {
  const [statuses, setStatuses] = useState<Record<string, RecommendationStatus>>(
    Object.fromEntries(recommendationsData.map((r) => [r.id, r.status]))
  );
  const savings = computeSavingsNarrative();
  const totalThreeYear = recommendationsData.reduce((s, r) => s + r.threeYearImpact, 0);

  const cycleStatus = (id: string) => {
    const order: RecommendationStatus[] = ["not_started", "in_progress", "completed", "dismissed"];
    setStatuses((prev) => {
      const next = order[(order.indexOf(prev[id]) + 1) % order.length];
      return { ...prev, [id]: next };
    });
  };

  const grouped = groupOrder.map((key) => ({
    key, ...groupConfig[key],
    items: recommendationsData.filter((r) => r.actionGroup === key),
  }));

  return (
    <div className="space-y-8">
      <div>
        <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-kixzo-green-700">
          <div className="h-2 w-2 rounded-full bg-kixzo-green-500" />
          Optimization Actions
        </div>
        <PageHeader
          title="Action Plan"
          description="Prioritized steps to reduce costs and improve operational efficiency"
          actions={<Button variant="secondary" size="sm">Export Plan</Button>}
        />
      </div>

      {/* Savings Narrative */}
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-5">
        <Card className="border-kixzo-green-100 bg-kixzo-green-50/30">
          <CardContent className="py-3.5">
            <p className="text-[10px] font-semibold uppercase tracking-widest text-kixzo-green-600">Annual Potential</p>
            <p className="mt-1 text-xl font-semibold tracking-tight text-kixzo-green-900">{formatCurrency(savings.potentialSavings)}</p>
          </CardContent>
        </Card>
        <Card className="border-kixzo-green-100 bg-kixzo-green-50/50">
          <CardContent className="py-3.5">
            <p className="text-[10px] font-semibold uppercase tracking-widest text-kixzo-green-700">Realized</p>
            <p className="mt-1 text-xl font-semibold tracking-tight text-kixzo-green-900">{formatCurrency(savings.realizedSavings)}</p>
          </CardContent>
        </Card>
        <Card className="border-kixzo-orange-100 bg-kixzo-orange-50/30">
          <CardContent className="py-3.5">
            <p className="text-[10px] font-semibold uppercase tracking-widest text-kixzo-orange-600">In Progress</p>
            <p className="mt-1 text-xl font-semibold tracking-tight text-kixzo-orange-900">{formatCurrency(savings.inProgressSavings)}</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="py-3.5">
            <p className="text-[10px] font-semibold uppercase tracking-widest text-zinc-400">Remaining</p>
            <p className="mt-1 text-xl font-semibold tracking-tight text-zinc-700">{formatCurrency(savings.remainingSavings)}</p>
          </CardContent>
        </Card>
        <Card className="border-kixzo-green-100 bg-kixzo-green-50/20">
          <CardContent className="py-3.5">
            <p className="text-[10px] font-semibold uppercase tracking-widest text-kixzo-green-600">3-Year Impact</p>
            <p className="mt-1 text-xl font-semibold tracking-tight text-kixzo-green-900">{formatCurrency(totalThreeYear)}</p>
          </CardContent>
        </Card>
      </div>

      {/* Grouped Actions */}
      {grouped.map((group) => {
        const GroupIcon = group.icon;
        const groupSavings = group.items.reduce((s, r) => s + r.annualSavings, 0);

        return (
          <div key={group.key} className="space-y-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <GroupIcon className={`h-4 w-4 ${group.accent}`} />
                <div>
                  <h2 className="text-sm font-semibold text-zinc-900">{group.title}</h2>
                  <p className="text-xs text-zinc-400">{group.description}</p>
                </div>
              </div>
              {groupSavings > 0 && <span className="text-sm font-semibold tabular-nums text-kixzo-green-700">{formatCurrency(groupSavings)}/yr</span>}
            </div>

            {group.items.length === 0 ? (
              <div className="rounded-lg border border-dashed border-zinc-200 py-6 text-center text-xs text-zinc-400">No actions in this category yet</div>
            ) : (
              <div className="space-y-2">
                {group.items.map((rec) => {
                  const currentStatus = statuses[rec.id];
                  const StatusIcon = statusIcons[currentStatus];
                  const linkedFinding = findingsData.find((f) => f.id === rec.findingId);
                  const linkedPhase = optimizationPhases.find((p) => p.id === rec.phaseId);

                  return (
                    <Card key={rec.id} className={`transition-shadow hover:shadow-sm ${currentStatus === "completed" ? "opacity-60" : currentStatus === "dismissed" ? "opacity-40" : ""}`}>
                      <CardContent className="p-5">
                        <div className="flex items-start justify-between gap-4">
                          <div className="min-w-0 flex-1">
                            {/* Badges row */}
                            <div className="flex flex-wrap items-center gap-1.5">
                              <PriorityBadge priority={rec.priority} />
                              <EffortBadge effort={rec.effort} />
                              <RiskBadge risk={rec.risk} />
                              <ActionTypeBadge type={rec.actionType} />
                            </div>

                            <h3 className="mt-2 text-sm font-medium text-zinc-900">{rec.title}</h3>
                            <p className="mt-1.5 text-sm leading-relaxed text-zinc-500">{rec.description}</p>

                            {/* Impact */}
                            <div className="mt-3 flex items-center gap-1.5 text-xs">
                              <ArrowRight className="h-3.5 w-3.5 text-kixzo-green-500" />
                              <span className="font-medium text-kixzo-green-700">{rec.impact}</span>
                            </div>

                            {/* Time-based savings */}
                            <div className="mt-3 flex gap-4 text-xs">
                              <div>
                                <span className="text-zinc-400">Quarterly: </span>
                                <span className="font-medium tabular-nums text-kixzo-green-700">{formatCurrency(rec.quarterlySavings)}</span>
                              </div>
                              <div>
                                <span className="text-zinc-400">Annual: </span>
                                <span className="font-medium tabular-nums text-kixzo-green-700">{formatCurrency(rec.annualSavings)}</span>
                              </div>
                              <div>
                                <span className="text-zinc-400">3-Year: </span>
                                <span className="font-medium tabular-nums text-kixzo-green-700">{formatCurrency(rec.threeYearImpact)}</span>
                              </div>
                            </div>

                            {/* Execution details */}
                            <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs text-zinc-400">
                              <span className="flex items-center gap-1"><User className="h-3 w-3" />{rec.owner} ({rec.ownerRole})</span>
                              <span className="flex items-center gap-1"><Calendar className="h-3 w-3" />Due {rec.targetDate}</span>
                              {linkedPhase && <Link href="/optimization" className="flex items-center gap-1 text-kixzo-orange-500 hover:text-kixzo-orange-600"><Link2 className="h-3 w-3" />Phase {linkedPhase.phase}</Link>}
                              {linkedFinding && <Link href="/findings" className="flex items-center gap-1 text-kixzo-orange-500 hover:text-kixzo-orange-600"><Link2 className="h-3 w-3" />{linkedFinding.title.length > 30 ? linkedFinding.title.slice(0, 30) + "..." : linkedFinding.title}</Link>}
                            </div>

                            {/* Next step */}
                            <div className="mt-2 rounded-md bg-zinc-50 px-3 py-2 text-xs">
                              <span className="font-medium text-zinc-500">Next step: </span>
                              <span className="text-zinc-600">{rec.nextStep}</span>
                            </div>
                          </div>

                          <div className="flex flex-col items-end gap-2">
                            <p className="text-lg font-semibold tabular-nums text-kixzo-green-700">{formatCurrency(rec.annualSavings)}</p>
                            <button onClick={() => cycleStatus(rec.id)} className="flex items-center gap-1.5 rounded-lg bg-zinc-50 px-3 py-1.5 text-xs font-medium text-zinc-600 ring-1 ring-zinc-200 transition-colors hover:bg-zinc-100">
                              <StatusIcon className="h-3.5 w-3.5" />
                              <StatusBadge status={currentStatus} />
                            </button>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  );
                })}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
