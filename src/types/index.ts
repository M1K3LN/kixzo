// Core domain types for Kixzo

export type UploadStatus = "pending" | "processing" | "completed" | "error";
export type FindingType = "duplicate" | "overcharge" | "anomaly" | "underutilized" | "overlap" | "overallocated";
export type Severity = "high" | "medium" | "low";
export type Effort = "easy" | "moderate" | "hard";
export type Priority = "high" | "medium" | "low";
export type Risk = "low" | "medium" | "high";
export type ActionType = "operational" | "contract" | "behavioral";
export type ConfidenceLevel = "high" | "medium" | "low";
export type RecommendationStatus = "not_started" | "in_progress" | "completed" | "dismissed";
export type ReportStatus = "generating" | "ready" | "failed";
export type ReportType = "executive_summary" | "vendor_analysis" | "savings_opportunity" | "budget_variance" | "software_audit";

// Analysis Engine categories
export type AnalysisCategory = "contract_analysis" | "tool_analysis" | "underutilization" | "impact_analysis" | "license_optimization";

// Action groups
export type ActionGroup = "eliminate_waste" | "consolidate_tools" | "activate_existing" | "improve_roi";

// Optimization Plan
export type PhaseStatus = "not_started" | "in_progress" | "complete";

// Evidence signals supporting a finding
export interface EvidenceSignal {
  type: "usage" | "contract" | "comparative" | "trend" | "compliance" | "headcount";
  label: string;
  detail: string;
}

// Seat-to-Headcount Reconciliation
export interface SeatReconciliation {
  vendorName: string;
  productName: string;
  licensedSeats: number;
  employeeCount: number;
  activeUsers: number;
  costPerSeat: number;
  annualCost: number;
  excessSeats: number;
  seatToEmployeeRatio: number;
  overagePercent: number;
}

export interface OptimizationPhase {
  id: string;
  phase: number;
  title: string;
  description: string;
  status: PhaseStatus;
  actions: string[];
  outputs: string[];
  estimatedSavings: number;
  progress: number;
  linkedActionIds: string[];
}

export interface Upload {
  id: string;
  filename: string;
  fileType: string;
  fileSize: number;
  rowCount: number;
  status: UploadStatus;
  createdAt: string;
}

export interface Transaction {
  id: string;
  uploadId: string;
  date: string;
  vendor: string;
  category: string;
  description: string;
  amount: number;
  department: string;
}

export interface Finding {
  id: string;
  type: FindingType;
  analysisCategory: AnalysisCategory;
  severity: Severity;
  title: string;
  description: string;
  annualSavings: number;
  quarterlySavings: number;
  threeYearImpact: number;
  vendors: string[];
  department?: string;
  confidence: number;
  confidenceLevel: ConfidenceLevel;
  confidenceReasoning: string;
  evidence: EvidenceSignal[];
  linkedActionIds: string[];
  createdAt: string;
}

export interface Recommendation {
  id: string;
  findingId?: string;
  priority: Priority;
  actionGroup: ActionGroup;
  actionType: ActionType;
  title: string;
  description: string;
  impact: string;
  effort: Effort;
  risk: Risk;
  annualSavings: number;
  quarterlySavings: number;
  threeYearImpact: number;
  status: RecommendationStatus;
  nextStep: string;
  owner: string;
  ownerRole: string;
  targetDate: string;
  phaseId: string;
  createdAt: string;
}

export interface Vendor {
  id: string;
  name: string;
  category: string;
  totalSpend: number;
  transactionCount: number;
  departments: string[];
  contractEnd?: string;
  trend: "up" | "down" | "stable";
  trendPercent: number;
  flags: VendorFlag[];
}

export interface VendorFlag {
  type: "overlap" | "overcharge" | "expiring" | "underutilized";
  label: string;
}

export interface Report {
  id: string;
  title: string;
  type: ReportType;
  status: ReportStatus;
  summary: string;
  createdAt: string;
  pageCount?: number;
}

export interface DashboardMetrics {
  totalSpend: number;
  vendorCount: number;
  toolCount: number;
  underutilizedTools: number;
  unknownROI: number;
  potentialSavings: number;
  realizedSavings: number;
  savingsInProgress: number;
  findingsCount: number;
  uploadsProcessed: number;
  spendByCategory: { name: string; value: number }[];
  monthlySpend: { month: string; amount: number }[];
  topVendors: { name: string; amount: number }[];
}

export interface SavingsNarrative {
  totalSpend: number;
  potentialSavings: number;
  realizedSavings: number;
  inProgressSavings: number;
  remainingSavings: number;
  actionsTotal: number;
  actionsCompleted: number;
  actionsInProgress: number;
  optimizationProgress: number;
}

export interface CopilotMessage {
  id: string;
  role: "user" | "assistant";
  content: string;
  sources?: CopilotSource[];
  timestamp: string;
}

export interface CopilotSource {
  type: "finding" | "transaction" | "vendor" | "report";
  label: string;
  id: string;
}
