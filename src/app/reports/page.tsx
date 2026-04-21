"use client";

import {
  FileBarChart,
  FileText,
  Clock,
  CheckCircle2,
  AlertCircle,
  Plus,
  Download,
  ArrowRight,
} from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { PageHeader } from "@/components/ui/page-header";
import { Button } from "@/components/ui/button";
import { EmptyState } from "@/components/ui/empty-state";
import { formatRelativeDate } from "@/lib/format";
import { reportsData } from "@/data/mock-data";
import type { ReportType, ReportStatus } from "@/types";

const typeLabels: Record<ReportType, string> = {
  executive_summary: "Executive Summary",
  vendor_analysis: "Vendor Analysis",
  savings_opportunity: "Savings Opportunity",
  budget_variance: "Budget Variance",
  software_audit: "Software Audit",
};

const typeIcons: Record<ReportType, React.ComponentType<{ className?: string }>> = {
  executive_summary: FileBarChart,
  vendor_analysis: FileBarChart,
  savings_opportunity: FileBarChart,
  budget_variance: FileText,
  software_audit: FileText,
};

const statusConfig: Record<ReportStatus, { icon: React.ComponentType<{ className?: string }>; label: string; className: string }> = {
  generating: { icon: Clock, label: "Generating...", className: "text-kixzo-orange-600 bg-kixzo-orange-50" },
  ready: { icon: CheckCircle2, label: "Ready", className: "text-kixzo-green-600 bg-kixzo-green-50" },
  failed: { icon: AlertCircle, label: "Failed", className: "text-red-600 bg-red-50" },
};

const reportTemplates = [
  { type: "executive_summary" as const, description: "High-level budget overview with key findings and projected savings" },
  { type: "vendor_analysis" as const, description: "Vendor spend analysis with consolidation and renegotiation opportunities" },
  { type: "software_audit" as const, description: "Software license utilization, overlap, and ROI assessment" },
  { type: "budget_variance" as const, description: "Planned vs. actual expenditures by department and fund source" },
];

export default function ReportsPage() {
  return (
    <div className="space-y-8">
      <div>
        <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-kixzo-green-700">
          <div className="h-2 w-2 rounded-full bg-kixzo-green-500" />
          Outcomes
        </div>
        <PageHeader
          title="Reports"
          description="Structured analysis reports for your district leadership"
          actions={
            <Button size="sm">
              <Plus className="h-4 w-4" />
              Generate Report
            </Button>
          }
        />
      </div>

      <div>
        <h2 className="text-sm font-semibold text-zinc-900">Report Templates</h2>
        <p className="mt-0.5 text-xs text-zinc-400">Select a template to generate a new report from your data</p>
        <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2">
          {reportTemplates.map((template) => {
            const Icon = typeIcons[template.type];
            return (
              <button
                key={template.type}
                className="flex items-start gap-3 rounded-xl border border-zinc-200 bg-white p-4 text-left transition-all hover:border-zinc-300 hover:shadow-sm"
              >
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-kixzo-green-50">
                  <Icon className="h-4 w-4 text-kixzo-green-600" />
                </div>
                <div>
                  <p className="text-sm font-medium text-zinc-900">{typeLabels[template.type]}</p>
                  <p className="mt-0.5 text-xs leading-relaxed text-zinc-400">{template.description}</p>
                </div>
                <ArrowRight className="ml-auto mt-0.5 h-4 w-4 shrink-0 text-zinc-300" />
              </button>
            );
          })}
        </div>
      </div>

      <div>
        <h2 className="text-sm font-semibold text-zinc-900">Generated Reports</h2>
        <p className="mt-0.5 text-xs text-zinc-400">{reportsData.length} reports</p>

        <div className="mt-3 space-y-3">
          {reportsData.length === 0 ? (
            <EmptyState
              icon={FileBarChart}
              title="No reports yet"
              description="Generate your first report to deliver structured insights to district leadership."
              action={
                <Button size="sm">
                  <Plus className="h-4 w-4" />
                  Generate Report
                </Button>
              }
            />
          ) : (
            reportsData.map((report) => {
              const status = statusConfig[report.status];
              const StatusIcon = status.icon;
              const TypeIcon = typeIcons[report.type];

              return (
                <Card key={report.id} className="transition-shadow hover:shadow-sm">
                  <CardContent className="flex items-start gap-4 p-5">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-zinc-50">
                      <TypeIcon className="h-5 w-5 text-zinc-400" />
                    </div>

                    <div className="min-w-0 flex-1">
                      <div className="flex items-center gap-2">
                        <h3 className="text-sm font-medium text-zinc-900">{report.title}</h3>
                        <span className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[11px] font-medium ${status.className}`}>
                          {report.status === "generating" && <StatusIcon className="h-3 w-3 animate-spin" />}
                          {status.label}
                        </span>
                      </div>
                      <div className="mt-0.5 flex items-center gap-2 text-xs text-zinc-400">
                        <span>{typeLabels[report.type]}</span>
                        <span>&middot;</span>
                        <span>{formatRelativeDate(report.createdAt)}</span>
                        {report.pageCount && (
                          <>
                            <span>&middot;</span>
                            <span>{report.pageCount} pages</span>
                          </>
                        )}
                      </div>
                      <p className="mt-2 text-sm leading-relaxed text-zinc-500">{report.summary}</p>
                    </div>

                    {report.status === "ready" && (
                      <Button variant="secondary" size="sm" className="shrink-0">
                        <Download className="h-3.5 w-3.5" />
                        Download
                      </Button>
                    )}
                  </CardContent>
                </Card>
              );
            })
          )}
        </div>
      </div>
    </div>
  );
}
