import { cn } from "@/lib/cn";
import type {
  Severity,
  Priority,
  Effort,
  Risk,
  ActionType,
  ConfidenceLevel,
  FindingType,
  RecommendationStatus,
  AnalysisCategory,
  ActionGroup,
  PhaseStatus,
} from "@/types";

// ── Brand-aligned severity: Blue (data/baseline) ────────────────────────────

const severityStyles: Record<Severity, string> = {
  high: "bg-red-50 text-red-700 ring-1 ring-red-600/10",
  medium: "bg-kixzo-orange-50 text-kixzo-orange-700 ring-1 ring-kixzo-orange-600/10",
  low: "bg-zinc-100 text-zinc-600 ring-1 ring-zinc-500/10",
};

// ── Brand-aligned priority ──────────────────────────────────────────────────

const priorityStyles: Record<Priority, string> = {
  high: "bg-red-50 text-red-700 ring-1 ring-red-600/10",
  medium: "bg-kixzo-orange-50 text-kixzo-orange-700 ring-1 ring-kixzo-orange-600/10",
  low: "bg-zinc-100 text-zinc-600 ring-1 ring-zinc-500/10",
};

// ── Effort: Green = outcomes ────────────────────────────────────────────────

const effortStyles: Record<Effort, string> = {
  easy: "bg-kixzo-green-50 text-kixzo-green-700 ring-1 ring-kixzo-green-600/10",
  moderate: "bg-kixzo-orange-50 text-kixzo-orange-700 ring-1 ring-kixzo-orange-600/10",
  hard: "bg-kixzo-blue-50 text-kixzo-blue-700 ring-1 ring-kixzo-blue-600/10",
};

const effortLabels: Record<Effort, string> = {
  easy: "Quick Win",
  moderate: "Moderate Effort",
  hard: "Strategic Initiative",
};

// ── Finding types: Orange = Kixzo analysis ──────────────────────────────────

const findingTypeStyles: Record<FindingType, string> = {
  overlap: "bg-kixzo-orange-50 text-kixzo-orange-700 ring-1 ring-kixzo-orange-600/10",
  overcharge: "bg-red-50 text-red-700 ring-1 ring-red-600/10",
  anomaly: "bg-amber-50 text-amber-700 ring-1 ring-amber-600/10",
  underutilized: "bg-kixzo-blue-50 text-kixzo-blue-700 ring-1 ring-kixzo-blue-600/10",
  duplicate: "bg-kixzo-orange-50 text-kixzo-orange-700 ring-1 ring-kixzo-orange-600/10",
  overallocated: "bg-red-50 text-red-700 ring-1 ring-red-600/10",
};

const findingTypeLabels: Record<FindingType, string> = {
  overlap: "Overlap",
  overcharge: "Overcharge",
  anomaly: "Anomaly",
  underutilized: "Underutilized",
  duplicate: "Duplicate",
  overallocated: "Overallocated",
};

// ── Analysis categories: Orange = Kixzo system ──────────────────────────────

const analysisCategoryStyles: Record<AnalysisCategory, string> = {
  contract_analysis: "bg-kixzo-orange-50 text-kixzo-orange-700 ring-1 ring-kixzo-orange-600/10",
  tool_analysis: "bg-kixzo-orange-50 text-kixzo-orange-700 ring-1 ring-kixzo-orange-600/10",
  underutilization: "bg-kixzo-blue-50 text-kixzo-blue-700 ring-1 ring-kixzo-blue-600/10",
  impact_analysis: "bg-amber-50 text-amber-700 ring-1 ring-amber-600/10",
  license_optimization: "bg-red-50 text-red-700 ring-1 ring-red-600/10",
};

const analysisCategoryLabels: Record<AnalysisCategory, string> = {
  contract_analysis: "Contract Analysis",
  tool_analysis: "Tool Analysis",
  underutilization: "Underutilization",
  impact_analysis: "Impact Analysis",
  license_optimization: "License Optimization",
};

// ── Action groups: Green = outcomes ─────────────────────────────────────────

const actionGroupStyles: Record<ActionGroup, string> = {
  eliminate_waste: "bg-red-50 text-red-700 ring-1 ring-red-600/10",
  consolidate_tools: "bg-kixzo-orange-50 text-kixzo-orange-700 ring-1 ring-kixzo-orange-600/10",
  activate_existing: "bg-kixzo-blue-50 text-kixzo-blue-700 ring-1 ring-kixzo-blue-600/10",
  improve_roi: "bg-kixzo-green-50 text-kixzo-green-700 ring-1 ring-kixzo-green-600/10",
};

const actionGroupLabels: Record<ActionGroup, string> = {
  eliminate_waste: "Eliminate Waste",
  consolidate_tools: "Consolidate Tools",
  activate_existing: "Activate Existing",
  improve_roi: "Improve ROI",
};

// ── Status: Green for completion ────────────────────────────────────────────

const statusStyles: Record<RecommendationStatus, string> = {
  not_started: "bg-zinc-100 text-zinc-600 ring-1 ring-zinc-500/10",
  in_progress: "bg-kixzo-orange-50 text-kixzo-orange-700 ring-1 ring-kixzo-orange-600/10",
  completed: "bg-kixzo-green-50 text-kixzo-green-700 ring-1 ring-kixzo-green-600/10",
  dismissed: "bg-zinc-100 text-zinc-400 ring-1 ring-zinc-400/10",
};

const phaseStatusStyles: Record<PhaseStatus, string> = {
  not_started: "bg-zinc-100 text-zinc-500 ring-1 ring-zinc-400/10",
  in_progress: "bg-kixzo-orange-50 text-kixzo-orange-700 ring-1 ring-kixzo-orange-600/10",
  complete: "bg-kixzo-green-50 text-kixzo-green-700 ring-1 ring-kixzo-green-600/10",
};

const phaseStatusLabels: Record<PhaseStatus, string> = {
  not_started: "Not Started",
  in_progress: "In Progress",
  complete: "Complete",
};

// ── Base ────────────────────────────────────────────────────────────────────

function BaseBadge({
  className,
  children,
}: {
  className: string;
  children: React.ReactNode;
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full px-2 py-0.5 text-xs font-medium",
        className
      )}
    >
      {children}
    </span>
  );
}

export function SeverityBadge({ severity }: { severity: Severity }) {
  return <BaseBadge className={severityStyles[severity]}>{severity}</BaseBadge>;
}

export function PriorityBadge({ priority }: { priority: Priority }) {
  return (
    <BaseBadge className={priorityStyles[priority]}>
      {priority} priority
    </BaseBadge>
  );
}

export function EffortBadge({ effort }: { effort: Effort }) {
  return (
    <BaseBadge className={effortStyles[effort]}>
      {effortLabels[effort]}
    </BaseBadge>
  );
}

export function FindingTypeBadge({ type }: { type: FindingType }) {
  return (
    <BaseBadge className={findingTypeStyles[type]}>
      {findingTypeLabels[type]}
    </BaseBadge>
  );
}

export function AnalysisCategoryBadge({ category }: { category: AnalysisCategory }) {
  return (
    <BaseBadge className={analysisCategoryStyles[category]}>
      {analysisCategoryLabels[category]}
    </BaseBadge>
  );
}

export function ActionGroupBadge({ group }: { group: ActionGroup }) {
  return (
    <BaseBadge className={actionGroupStyles[group]}>
      {actionGroupLabels[group]}
    </BaseBadge>
  );
}

export function StatusBadge({ status }: { status: RecommendationStatus }) {
  const labels: Record<RecommendationStatus, string> = {
    not_started: "Not Started",
    in_progress: "In Progress",
    completed: "Completed",
    dismissed: "Dismissed",
  };
  return (
    <BaseBadge className={statusStyles[status]}>{labels[status]}</BaseBadge>
  );
}

export function PhaseStatusBadge({ status }: { status: PhaseStatus }) {
  return (
    <BaseBadge className={phaseStatusStyles[status]}>
      {phaseStatusLabels[status]}
    </BaseBadge>
  );
}

// ── Risk ────────────────────────────────────────────────────────────────────

const riskStyles: Record<Risk, string> = {
  low: "bg-kixzo-green-50 text-kixzo-green-700 ring-1 ring-kixzo-green-600/10",
  medium: "bg-kixzo-orange-50 text-kixzo-orange-700 ring-1 ring-kixzo-orange-600/10",
  high: "bg-red-50 text-red-700 ring-1 ring-red-600/10",
};

export function RiskBadge({ risk }: { risk: Risk }) {
  return <BaseBadge className={riskStyles[risk]}>{risk} risk</BaseBadge>;
}

// ── Action Type ─────────────────────────────────────────────────────────────

const actionTypeStyles: Record<ActionType, string> = {
  operational: "bg-zinc-100 text-zinc-600 ring-1 ring-zinc-500/10",
  contract: "bg-kixzo-blue-50 text-kixzo-blue-700 ring-1 ring-kixzo-blue-600/10",
  behavioral: "bg-violet-50 text-violet-700 ring-1 ring-violet-600/10",
};

const actionTypeLabels: Record<ActionType, string> = {
  operational: "Operational",
  contract: "Contract",
  behavioral: "Behavioral",
};

export function ActionTypeBadge({ type }: { type: ActionType }) {
  return (
    <BaseBadge className={actionTypeStyles[type]}>
      {actionTypeLabels[type]}
    </BaseBadge>
  );
}

// ── Confidence Level ────────────────────────────────────────────────────────

const confidenceStyles: Record<ConfidenceLevel, string> = {
  high: "bg-kixzo-green-50 text-kixzo-green-700 ring-1 ring-kixzo-green-600/10",
  medium: "bg-kixzo-orange-50 text-kixzo-orange-700 ring-1 ring-kixzo-orange-600/10",
  low: "bg-zinc-100 text-zinc-500 ring-1 ring-zinc-400/10",
};

export function ConfidenceBadge({ level }: { level: ConfidenceLevel }) {
  return (
    <BaseBadge className={confidenceStyles[level]}>
      {level} confidence
    </BaseBadge>
  );
}
