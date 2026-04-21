"use client";

import { useState } from "react";
import {
  FileSearch, ChevronDown, ChevronUp, ScanSearch, ArrowRight,
  Link2, FileText, Scale, TrendingUp, Shield, BarChart3, Users,
} from "lucide-react";
import Link from "next/link";
import { Card, CardContent } from "@/components/ui/card";
import { SeverityBadge, FindingTypeBadge, StatusBadge, ConfidenceBadge } from "@/components/ui/badge";
import { PageHeader } from "@/components/ui/page-header";
import { StatCard } from "@/components/ui/stat-card";
import { formatCurrency } from "@/lib/format";
import { findingsData, recommendationsData, computeSavingsNarrative } from "@/data/mock-data";
import type { AnalysisCategory, EvidenceSignal } from "@/types";

const categoryConfig: Record<AnalysisCategory, { title: string; description: string }> = {
  license_optimization: { title: "License Optimization", description: "Purchased seat counts reconciled against employee headcount to detect overpayment" },
  contract_analysis: { title: "Contract Analysis", description: "Vendor pricing benchmarked against market rates and contract compliance verified" },
  tool_analysis: { title: "Tool Analysis", description: "Software and service tools mapped for feature overlap and redundancy" },
  underutilization: { title: "Underutilization", description: "Licensed tools measured against actual adoption and usage rates" },
  impact_analysis: { title: "Impact Analysis", description: "Spending patterns analyzed for anomalies, trends, and ROI gaps" },
};

const categoryOrder: AnalysisCategory[] = ["license_optimization", "contract_analysis", "tool_analysis", "underutilization", "impact_analysis"];

const evidenceIcons: Record<EvidenceSignal["type"], React.ComponentType<{ className?: string }>> = {
  usage: BarChart3, contract: FileText, comparative: Scale, trend: TrendingUp, compliance: Shield, headcount: Users,
};

export default function FindingsPage() {
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const savings = computeSavingsNarrative();

  const totalSavings = findingsData.reduce((s, f) => s + f.annualSavings, 0);
  const totalThreeYear = findingsData.reduce((s, f) => s + f.threeYearImpact, 0);
  const highCount = findingsData.filter((f) => f.severity === "high").length;

  const grouped = categoryOrder.map((cat) => ({
    category: cat, ...categoryConfig[cat],
    findings: findingsData.filter((f) => f.analysisCategory === cat),
  }));

  return (
    <div className="space-y-8">
      <div>
        <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-kixzo-orange-600">
          <div className="h-2 w-2 rounded-full bg-kixzo-orange-500" />
          Kixzo Analysis Engine
        </div>
        <PageHeader
          title="Findings"
          description={`${findingsData.length} issues identified across 14,613 rows of financial data`}
        />
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-4">
        <StatCard label="Total Findings" value={findingsData.length.toString()} detail={`${highCount} high severity`} icon={ScanSearch} accent="bg-kixzo-orange-500" />
        <StatCard label="Annual Savings" value={formatCurrency(totalSavings)} detail={`${formatCurrency(savings.realizedSavings)} realized`} icon={FileSearch} accent="bg-kixzo-green-600" />
        <StatCard label="3-Year Impact" value={formatCurrency(totalThreeYear)} detail="Projected cumulative savings" icon={TrendingUp} accent="bg-kixzo-green-600" />
        <StatCard label="High Confidence" value={`${findingsData.filter((f) => f.confidenceLevel === "high").length} of ${findingsData.length}`} detail="Findings with strong evidence" icon={Shield} accent="bg-kixzo-blue-600" />
      </div>

      {grouped.map((group) => (
        <div key={group.category} className="space-y-3">
          <div className="flex items-center justify-between">
            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-sm font-semibold text-zinc-900">{group.title}</h2>
                <span className="rounded-full bg-zinc-100 px-2 py-0.5 text-xs tabular-nums text-zinc-500">{group.findings.length}</span>
              </div>
              <p className="mt-0.5 text-xs text-zinc-400">{group.description}</p>
            </div>
            <span className="text-sm font-semibold tabular-nums text-kixzo-green-700">
              {formatCurrency(group.findings.reduce((s, f) => s + f.annualSavings, 0))}
            </span>
          </div>

          {group.findings.length === 0 ? (
            <div className="rounded-lg border border-dashed border-zinc-200 py-6 text-center text-xs text-zinc-400">No findings in this category</div>
          ) : (
            <div className="space-y-2">
              {group.findings.map((finding) => {
                const isExpanded = expandedId === finding.id;
                const linkedActions = recommendationsData.filter((r) => finding.linkedActionIds.includes(r.id));

                return (
                  <Card key={finding.id} className={`transition-shadow hover:shadow-sm ${finding.severity === "high" ? "border-red-100" : ""}`}>
                    <CardContent className="p-5">
                      <div className="flex items-start justify-between gap-4">
                        <div className="min-w-0 flex-1">
                          <div className="flex flex-wrap items-center gap-1.5">
                            <FindingTypeBadge type={finding.type} />
                            <SeverityBadge severity={finding.severity} />
                            <ConfidenceBadge level={finding.confidenceLevel} />
                            {finding.department && <span className="text-[11px] text-zinc-400">{finding.department}</span>}
                          </div>
                          <h3 className="mt-1.5 text-sm font-medium text-zinc-900 leading-snug">{finding.title}</h3>
                        </div>
                        <div className="shrink-0 text-right">
                          <p className="text-base font-semibold tabular-nums text-kixzo-green-700">{formatCurrency(finding.annualSavings)}</p>
                          <p className="text-[11px] text-zinc-400">per year</p>
                        </div>
                      </div>

                      <button
                        onClick={() => setExpandedId(isExpanded ? null : finding.id)}
                        className="mt-2 flex items-center gap-1 text-xs font-medium text-zinc-400 hover:text-zinc-600"
                      >
                        {isExpanded ? <>Less detail <ChevronUp className="h-3 w-3" /></> : <>View analysis <ChevronDown className="h-3 w-3" /></>}
                      </button>

                      {isExpanded && (
                        <div className="mt-3 space-y-4 border-t border-zinc-100 pt-3">
                          <p className="text-sm leading-relaxed text-zinc-600">{finding.description}</p>

                          {/* Confidence Reasoning */}
                          <div className="rounded-lg bg-zinc-50 px-3.5 py-2.5">
                            <p className="text-[11px] font-semibold uppercase tracking-widest text-zinc-400">Confidence Assessment</p>
                            <p className="mt-1 text-sm text-zinc-600">{finding.confidenceReasoning}</p>
                            <div className="mt-2 flex items-center gap-1.5">
                              <div className="h-1.5 w-16 rounded-full bg-zinc-200">
                                <div className="h-1.5 rounded-full bg-kixzo-orange-500" style={{ width: `${finding.confidence}%` }} />
                              </div>
                              <span className="text-xs font-medium tabular-nums text-zinc-600">{finding.confidence}%</span>
                            </div>
                          </div>

                          {/* Evidence Signals */}
                          {finding.evidence.length > 0 && (
                            <div>
                              <p className="text-[11px] font-semibold uppercase tracking-widest text-zinc-400">Supporting Evidence</p>
                              <div className="mt-2 space-y-2">
                                {finding.evidence.map((ev, i) => {
                                  const EvIcon = evidenceIcons[ev.type];
                                  return (
                                    <div key={i} className="flex items-start gap-2.5 rounded-lg border border-zinc-100 px-3 py-2.5">
                                      <EvIcon className="mt-0.5 h-3.5 w-3.5 shrink-0 text-kixzo-orange-500" />
                                      <div>
                                        <p className="text-xs font-medium text-zinc-700">{ev.label}</p>
                                        <p className="text-xs text-zinc-500">{ev.detail}</p>
                                      </div>
                                    </div>
                                  );
                                })}
                              </div>
                            </div>
                          )}

                          {/* Time-Based Savings */}
                          <div className="grid grid-cols-3 gap-3">
                            <div className="rounded-lg bg-kixzo-green-50/50 px-3 py-2">
                              <p className="text-[10px] font-semibold uppercase tracking-widest text-kixzo-green-600">Quarterly</p>
                              <p className="mt-0.5 text-sm font-semibold tabular-nums text-kixzo-green-800">{formatCurrency(finding.quarterlySavings)}</p>
                            </div>
                            <div className="rounded-lg bg-kixzo-green-50/50 px-3 py-2">
                              <p className="text-[10px] font-semibold uppercase tracking-widest text-kixzo-green-600">Annual</p>
                              <p className="mt-0.5 text-sm font-semibold tabular-nums text-kixzo-green-800">{formatCurrency(finding.annualSavings)}</p>
                            </div>
                            <div className="rounded-lg bg-kixzo-green-50/50 px-3 py-2">
                              <p className="text-[10px] font-semibold uppercase tracking-widest text-kixzo-green-600">3-Year</p>
                              <p className="mt-0.5 text-sm font-semibold tabular-nums text-kixzo-green-800">{formatCurrency(finding.threeYearImpact)}</p>
                            </div>
                          </div>

                          {/* Vendor tags */}
                          <div className="flex flex-wrap gap-1.5">
                            {finding.vendors.map((v) => <span key={v} className="rounded-md bg-zinc-100 px-2 py-0.5 text-xs text-zinc-600">{v}</span>)}
                          </div>

                          {/* Linked Actions */}
                          {linkedActions.length > 0 && (
                            <div className="rounded-lg border border-zinc-100 bg-zinc-50 p-3">
                              <p className="text-[11px] font-semibold uppercase tracking-widest text-zinc-400">Connected Actions</p>
                              {linkedActions.map((action) => (
                                <div key={action.id} className="mt-2 flex items-center justify-between gap-2">
                                  <div className="flex items-center gap-2 min-w-0">
                                    <StatusBadge status={action.status} />
                                    <span className="truncate text-sm text-zinc-700">{action.title}</span>
                                  </div>
                                  <Link href="/recommendations" className="flex shrink-0 items-center gap-1 text-xs text-kixzo-orange-500 hover:text-kixzo-orange-600">
                                    <Link2 className="h-3 w-3" /> View
                                  </Link>
                                </div>
                              ))}
                            </div>
                          )}
                        </div>
                      )}
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          )}
        </div>
      ))}

      <Card className="border-kixzo-green-100 bg-kixzo-green-50/20">
        <CardContent className="flex items-center justify-between py-4">
          <div>
            <p className="text-sm font-medium text-kixzo-green-900">{formatCurrency(totalSavings)}/yr identified &middot; {formatCurrency(totalThreeYear)} over 3 years</p>
            <p className="text-xs text-kixzo-green-600">{recommendationsData.length} actions generated from these findings</p>
          </div>
          <Link href="/recommendations">
            <button className="flex items-center gap-1.5 rounded-lg bg-kixzo-green-600 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-kixzo-green-700">
              View Action Plan <ArrowRight className="h-4 w-4" />
            </button>
          </Link>
        </CardContent>
      </Card>
    </div>
  );
}
