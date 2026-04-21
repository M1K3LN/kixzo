import type {
  DashboardMetrics, Finding, Recommendation, Vendor, Report,
  Upload, CopilotMessage, OptimizationPhase, SavingsNarrative,
  SeatReconciliation,
} from "@/types";

// ── Seat-to-Headcount Reconciliation ─────────────────────────────────────────

export const districtEmployeeCount = 820; // total staff (teachers + admin + support)

export const seatReconciliationData: SeatReconciliation[] = [
  { vendorName: "Google Workspace for Education", productName: "Google Workspace", licensedSeats: 1_200, employeeCount: 820, activeUsers: 780, costPerSeat: 5.50, annualCost: 79_200, excessSeats: 380, seatToEmployeeRatio: 1.46, overagePercent: 46 },
  { vendorName: "Microsoft 365 Education", productName: "Microsoft 365 A3", licensedSeats: 950, employeeCount: 820, activeUsers: 410, costPerSeat: 7.00, annualCost: 79_800, excessSeats: 130, seatToEmployeeRatio: 1.16, overagePercent: 16 },
  { vendorName: "Zoom Education", productName: "Zoom Meetings (Licensed)", licensedSeats: 600, employeeCount: 820, activeUsers: 185, costPerSeat: 13.33, annualCost: 96_000, excessSeats: 415, seatToEmployeeRatio: 0.73, overagePercent: 0 },
  { vendorName: "Instructure (Canvas)", productName: "Canvas LMS", licensedSeats: 450, employeeCount: 820, activeUsers: 127, costPerSeat: 89.00, annualCost: 40_050, excessSeats: 323, seatToEmployeeRatio: 0.55, overagePercent: 0 },
  { vendorName: "NWEA", productName: "MAP Growth", licensedSeats: 400, employeeCount: 820, activeUsers: 220, costPerSeat: 112.50, annualCost: 45_000, excessSeats: 180, seatToEmployeeRatio: 0.49, overagePercent: 0 },
];

// Detection: flag vendors where licensedSeats > employeeCount (seats bought for people who don't exist)
export function detectSeatOverallocation(data: SeatReconciliation[], headcount: number) {
  return data
    .filter((d) => d.licensedSeats > headcount)
    .map((d) => {
      const excessOverHeadcount = d.licensedSeats - headcount;
      const wastedSpend = excessOverHeadcount * d.costPerSeat;
      return { ...d, excessOverHeadcount, annualWaste: Math.round(wastedSpend * 12) };
    });
}

export const seatOverallocations = detectSeatOverallocation(seatReconciliationData, districtEmployeeCount);

// Total license waste from seat overallocations
export const totalLicenseWaste = seatOverallocations.reduce(
  (sum, s) => sum + Math.round((s.licensedSeats - districtEmployeeCount) * s.costPerSeat * 12), 0
);

// ── Dashboard ────────────────────────────────────────────────────────────────

export const dashboardMetrics: DashboardMetrics = {
  totalSpend: 4_215_800, vendorCount: 187, toolCount: 47,
  underutilizedTools: 14, unknownROI: 22,
  potentialSavings: 348_700, realizedSavings: 52_000, savingsInProgress: 108_250,
  findingsCount: 12, uploadsProcessed: 6,
  spendByCategory: [
    { name: "Software & Licenses", value: 892_000 },
    { name: "Facilities & Maintenance", value: 745_000 },
    { name: "Curriculum & Materials", value: 612_000 },
    { name: "Professional Development", value: 385_000 },
    { name: "Transportation", value: 478_000 },
    { name: "Food Services", value: 534_000 },
    { name: "Staffing & Substitutes", value: 312_000 },
    { name: "Administrative & Other", value: 257_800 },
  ],
  monthlySpend: [
    { month: "Jul", amount: 285_000 }, { month: "Aug", amount: 620_000 },
    { month: "Sep", amount: 445_000 }, { month: "Oct", amount: 378_000 },
    { month: "Nov", amount: 342_000 }, { month: "Dec", amount: 268_000 },
    { month: "Jan", amount: 395_000 }, { month: "Feb", amount: 328_000 },
    { month: "Mar", amount: 365_000 }, { month: "Apr", amount: 312_000 },
    { month: "May", amount: 278_000 }, { month: "Jun", amount: 198_800 },
  ],
  topVendors: [
    { name: "Pearson Education", amount: 285_000 },
    { name: "Aramark Food Services", amount: 234_000 },
    { name: "Google Workspace for Education", amount: 178_500 },
    { name: "First Student Transportation", amount: 165_000 },
    { name: "Scholastic Inc.", amount: 142_000 },
    { name: "CDW Government", amount: 128_500 },
    { name: "Kelly Education (Substitutes)", amount: 118_000 },
    { name: "Follett School Solutions", amount: 96_400 },
  ],
};

// ── Uploads ──────────────────────────────────────────────────────────────────

export const uploadsData: Upload[] = [
  { id: "u1", filename: "FY2025_Purchase_Orders.xlsx", fileType: "xlsx", fileSize: 2_450_000, rowCount: 4_832, status: "completed", createdAt: "2025-03-15T10:24:00Z" },
  { id: "u2", filename: "Software_License_Inventory.csv", fileType: "csv", fileSize: 185_000, rowCount: 312, status: "completed", createdAt: "2025-03-15T10:26:00Z" },
  { id: "u3", filename: "Vendor_Payments_Q1-Q3.xlsx", fileType: "xlsx", fileSize: 3_120_000, rowCount: 6_241, status: "completed", createdAt: "2025-03-16T08:15:00Z" },
  { id: "u4", filename: "Transportation_Contracts_2025.csv", fileType: "csv", fileSize: 94_000, rowCount: 48, status: "completed", createdAt: "2025-03-16T09:02:00Z" },
  { id: "u5", filename: "Budget_vs_Actuals_FY2025.xlsx", fileType: "xlsx", fileSize: 1_870_000, rowCount: 2_156, status: "processing", createdAt: "2025-03-17T14:30:00Z" },
  { id: "u6", filename: "Food_Services_Invoices.csv", fileType: "csv", fileSize: 445_000, rowCount: 1_024, status: "completed", createdAt: "2025-03-17T15:45:00Z" },
];

// ── Findings ─────────────────────────────────────────────────────────────────

export const findingsData: Finding[] = [
  {
    id: "f2", type: "overcharge", analysisCategory: "contract_analysis", severity: "high",
    title: "Custodial Services Contract 34% Above Market",
    description: "CleanCorp Services is charging $14.20/sq ft for custodial services. The regional average for comparable K-12 districts is $10.60/sq ft. The current 3-year contract expires August 2025.",
    annualSavings: 68_000, quarterlySavings: 17_000, threeYearImpact: 204_000,
    vendors: ["CleanCorp Services"], department: "Facilities & Operations",
    confidence: 91, confidenceLevel: "high",
    confidenceReasoning: "Rate comparison based on 12 comparable districts in the region. Contract terms verified against original agreement.",
    evidence: [
      { type: "comparative", label: "Above Market Rate", detail: "$14.20/sq ft vs. $10.60/sq ft regional average (34% premium)" },
      { type: "contract", label: "Contract Expiring", detail: "Current 3-year agreement ends August 2025 — renewal window open" },
      { type: "trend", label: "Rate Escalation", detail: "CleanCorp increased rates 8% at last renewal vs. 2% market average" },
    ],
    linkedActionIds: ["r2"], createdAt: "2025-03-16T12:00:00Z",
  },
  {
    id: "f6", type: "overcharge", analysisCategory: "contract_analysis", severity: "medium",
    title: "Substitute Staffing Markup Above Contract Terms",
    description: "Kelly Education invoices show an average markup of 52% on substitute teacher daily rates, exceeding the contracted 42% markup. Over 1,200 placements this year, the 10-point overage represents approximately $18,000 in excess charges.",
    annualSavings: 18_000, quarterlySavings: 4_500, threeYearImpact: 54_000,
    vendors: ["Kelly Education"], department: "Human Resources",
    confidence: 88, confidenceLevel: "high",
    confidenceReasoning: "Invoice-level analysis of 1,200 placements against contracted markup rate. Overage is systematic, not isolated.",
    evidence: [
      { type: "compliance", label: "Contract Violation", detail: "52% actual markup vs. 42% contracted — 10-point systematic overage" },
      { type: "trend", label: "Consistent Pattern", detail: "Overage present in 9 of 12 months, averaging $1,500/month excess" },
      { type: "comparative", label: "High Volume Impact", detail: "1,200 annual placements amplify per-placement overage to $18,000" },
    ],
    linkedActionIds: ["r6"], createdAt: "2025-03-16T12:00:00Z",
  },
  {
    id: "f1", type: "overlap", analysisCategory: "tool_analysis", severity: "high",
    title: "Duplicate Math Platforms Across Grade Bands",
    description: "Three separate math platforms are licensed district-wide: IXL ($68/student), DreamBox ($42/student), and Khan Academy District ($18/student). Usage data shows 82% of active sessions are on IXL alone.",
    annualSavings: 52_000, quarterlySavings: 13_000, threeYearImpact: 156_000,
    vendors: ["IXL Learning", "DreamBox Learning", "Khan Academy"], department: "Curriculum & Instruction",
    confidence: 94, confidenceLevel: "high",
    confidenceReasoning: "3 overlapping tools confirmed via license inventory. Usage data shows 82% concentration on IXL with <15 active DreamBox teachers.",
    evidence: [
      { type: "usage", label: "Low DreamBox Adoption", detail: "15 of 280 teachers active — 5% utilization rate" },
      { type: "usage", label: "IXL Dominance", detail: "82% of all math platform sessions are on IXL" },
      { type: "comparative", label: "Feature Overlap", detail: "All 3 platforms cover K-8 math practice with 85%+ feature parity" },
    ],
    linkedActionIds: ["r3"], createdAt: "2025-03-16T12:00:00Z",
  },
  {
    id: "f3", type: "overlap", analysisCategory: "tool_analysis", severity: "high",
    title: "Redundant Student Information Systems",
    description: "Both PowerSchool SIS ($85,000/yr) and Infinite Campus ($62,000/yr) are actively licensed. PowerSchool is used by elementary schools while Infinite Campus is used by secondary. Neither system is at capacity.",
    annualSavings: 72_000, quarterlySavings: 18_000, threeYearImpact: 216_000,
    vendors: ["PowerSchool", "Infinite Campus"], department: "Technology",
    confidence: 97, confidenceLevel: "high",
    confidenceReasoning: "Both SIS licenses confirmed active with split deployment. Either system can handle full district load. No technical barrier to consolidation.",
    evidence: [
      { type: "usage", label: "Split Deployment", detail: "Elementary on PowerSchool, secondary on Infinite Campus — no integrated view" },
      { type: "comparative", label: "Full Overlap", detail: "Both systems provide identical SIS functionality (attendance, grades, reporting)" },
      { type: "contract", label: "Staggered Renewals", detail: "Infinite Campus renews Dec 2025 — consolidation window available" },
    ],
    linkedActionIds: ["r1"], createdAt: "2025-03-16T12:00:00Z",
  },
  {
    id: "f7", type: "duplicate", analysisCategory: "tool_analysis", severity: "medium",
    title: "Overlapping Assessment Tools",
    description: "The district licenses both NWEA MAP ($45,000/yr) and Renaissance Star ($32,000/yr) for student assessment. Both tools measure reading and math proficiency with comparable accuracy.",
    annualSavings: 32_000, quarterlySavings: 8_000, threeYearImpact: 96_000,
    vendors: ["NWEA", "Renaissance Learning"], department: "Curriculum & Instruction",
    confidence: 85, confidenceLevel: "medium",
    confidenceReasoning: "Feature overlap confirmed, but teacher preference data is self-reported. Formal evaluation needed to determine best-fit platform.",
    evidence: [
      { type: "usage", label: "Preference-Based Usage", detail: "Teachers choose platform by personal preference, not curriculum alignment" },
      { type: "comparative", label: "Comparable Accuracy", detail: "Both tools validated for K-8 reading and math assessment with similar reliability" },
    ],
    linkedActionIds: ["r4"], createdAt: "2025-03-16T12:00:00Z",
  },
  {
    id: "f9", type: "duplicate", analysisCategory: "tool_analysis", severity: "low",
    title: "Redundant Background Check Providers",
    description: "HR uses Sterling ($42/check) for staff background checks while Transportation uses Checkr ($29/check). Consolidating to one provider and negotiating volume pricing could reduce per-check costs to $24.",
    annualSavings: 5_400, quarterlySavings: 1_350, threeYearImpact: 16_200,
    vendors: ["Sterling", "Checkr"], department: "Human Resources",
    confidence: 92, confidenceLevel: "high",
    confidenceReasoning: "Per-check pricing verified from both vendors. Checkr enterprise quote received at $24/check for 500+ annual volume.",
    evidence: [
      { type: "comparative", label: "Price Differential", detail: "Sterling $42/check vs. Checkr $29/check — 45% cost difference for equivalent service" },
      { type: "usage", label: "Cross-Department Split", detail: "HR and Transportation each run ~250 checks/year independently" },
    ],
    linkedActionIds: ["r9"], createdAt: "2025-03-16T12:00:00Z",
  },
  {
    id: "f5", type: "underutilized", analysisCategory: "underutilization", severity: "medium",
    title: "Canvas LMS at 28% Adoption",
    description: "Canvas LMS is licensed for 450 teacher seats at $89/seat/year ($40,050 total). Only 127 teachers (28%) have logged in during the past 90 days.",
    annualSavings: 22_250, quarterlySavings: 5_563, threeYearImpact: 66_750,
    vendors: ["Instructure (Canvas)"], department: "Technology",
    confidence: 96, confidenceLevel: "high",
    confidenceReasoning: "Login data from Canvas admin console confirms 28% 90-day active rate. Seat count and per-seat pricing verified against contract.",
    evidence: [
      { type: "usage", label: "Low Active Users", detail: "127 of 450 licensed seats active in last 90 days (28%)" },
      { type: "contract", label: "Renewal Approaching", detail: "Canvas contract renews July 2025 — right-sizing window open" },
      { type: "trend", label: "Declining Adoption", detail: "Active users dropped from 165 to 127 over past two quarters" },
    ],
    linkedActionIds: ["r5"], createdAt: "2025-03-16T12:00:00Z",
  },
  {
    id: "f8", type: "underutilized", analysisCategory: "underutilization", severity: "low",
    title: "ParentSquare Communication Platform Low Engagement",
    description: "ParentSquare is licensed for $28,000/yr, but only 3 of 12 schools actively use it. The remaining schools use free alternatives (Remind, ClassDojo).",
    annualSavings: 18_600, quarterlySavings: 4_650, threeYearImpact: 55_800,
    vendors: ["ParentSquare"], department: "Communications",
    confidence: 82, confidenceLevel: "medium",
    confidenceReasoning: "School-level usage confirmed via admin reports. Savings estimate depends on whether district chooses full adoption or cancellation.",
    evidence: [
      { type: "usage", label: "Partial Adoption", detail: "3 of 12 schools active — 75% of the district using free alternatives" },
      { type: "comparative", label: "Free Alternatives Exist", detail: "Remind and ClassDojo provide basic parent communication at no cost" },
    ],
    linkedActionIds: ["r7"], createdAt: "2025-03-16T12:00:00Z",
  },
  {
    id: "f4", type: "anomaly", analysisCategory: "impact_analysis", severity: "medium",
    title: "Unusual Q3 Spike in Office Supply Purchases",
    description: "Office supply spending in March was $34,200 — 280% above the 12-month rolling average of $9,100. Multiple orders were placed by the same department within a 5-day window.",
    annualSavings: 12_500, quarterlySavings: 3_125, threeYearImpact: 37_500,
    vendors: ["Staples Business Advantage"], department: "Administration",
    confidence: 78, confidenceLevel: "medium",
    confidenceReasoning: "Spending anomaly is statistically significant (>2.5 standard deviations). Root cause (split purchasing vs. legitimate need) requires manual review.",
    evidence: [
      { type: "trend", label: "280% Spending Spike", detail: "$34,200 in March vs. $9,100 rolling 12-month average" },
      { type: "compliance", label: "Split Purchase Pattern", detail: "4 orders placed in 5 days, each under $8,600 approval threshold" },
    ],
    linkedActionIds: ["r8"], createdAt: "2025-03-16T12:00:00Z",
  },
  {
    id: "f10", type: "anomaly", analysisCategory: "impact_analysis", severity: "low",
    title: "Printing Costs Rising Despite Digital Initiatives",
    description: "Despite a stated goal to reduce paper usage by 30%, printing and copying costs have increased 12% year-over-year. The district spends $47,000 annually across 3 print vendors.",
    annualSavings: 14_100, quarterlySavings: 3_525, threeYearImpact: 42_300,
    vendors: ["Xerox", "Ricoh", "Canon Solutions"], department: "Administration",
    confidence: 72, confidenceLevel: "low",
    confidenceReasoning: "Trend is clear but savings estimate depends on behavioral change and print policy enforcement, which are harder to predict.",
    evidence: [
      { type: "trend", label: "Counter-Trend Spending", detail: "12% YoY increase despite 30% reduction goal — trend moving wrong direction" },
      { type: "comparative", label: "Fragmented Vendors", detail: "3 separate print vendors with no centralized management or volume pricing" },
    ],
    linkedActionIds: [], createdAt: "2025-03-16T12:00:00Z",
  },

  // License Optimization — Seat-to-Headcount findings
  {
    id: "f11", type: "overallocated", analysisCategory: "license_optimization", severity: "high",
    title: "Google Workspace: 380 Excess Seats Over Headcount",
    description: "The district licenses 1,200 Google Workspace seats for a staff of 820. That's 380 seats (46%) beyond total headcount — seats purchased for people who don't exist. At $5.50/seat/month, the district is paying $25,080/yr for unused capacity.",
    annualSavings: 25_080, quarterlySavings: 6_270, threeYearImpact: 75_240,
    vendors: ["Google Workspace for Education"], department: "Technology",
    confidence: 95, confidenceLevel: "high",
    confidenceReasoning: "Seat count verified from Google Admin Console. Employee headcount confirmed by HR at 820 FTE. 780 of 820 staff have active accounts, confirming no ghost users — overage is purely over-purchased licenses.",
    evidence: [
      { type: "headcount", label: "Seats Exceed Headcount", detail: "1,200 seats licensed vs. 820 employees — 380 excess (46% overage)" },
      { type: "usage", label: "Active Users Tracked", detail: "780 of 820 employees active (95% utilization of actual staff)" },
      { type: "comparative", label: "Per-Seat Cost Impact", detail: "$5.50/seat/month × 380 excess seats = $2,090/month wasted" },
    ],
    linkedActionIds: ["r10"], createdAt: "2025-03-18T09:00:00Z",
  },
  {
    id: "f12", type: "overallocated", analysisCategory: "license_optimization", severity: "medium",
    title: "Microsoft 365: 130 Seats Beyond Staff Count",
    description: "950 Microsoft 365 A3 licenses are provisioned against an 820-person staff. 130 seats exceed total headcount. Additionally, only 410 users (43%) are actively using the platform, suggesting both overallocation and underutilization.",
    annualSavings: 10_920, quarterlySavings: 2_730, threeYearImpact: 32_760,
    vendors: ["Microsoft 365 Education"], department: "Technology",
    confidence: 89, confidenceLevel: "high",
    confidenceReasoning: "License count from Microsoft Admin Center. Headcount verified. Active user count from 90-day sign-in report. Savings estimate conservative — based only on headcount excess, not utilization gap.",
    evidence: [
      { type: "headcount", label: "Seats Exceed Headcount", detail: "950 seats licensed vs. 820 employees — 130 excess (16% overage)" },
      { type: "usage", label: "Low Active Utilization", detail: "Only 410 of 820 employees active (50%) — suggests deeper right-sizing opportunity" },
      { type: "contract", label: "Annual Agreement", detail: "M365 A3 at $7.00/seat/month — reducing 130 seats saves $10,920/yr" },
    ],
    linkedActionIds: ["r11"], createdAt: "2025-03-18T09:00:00Z",
  },
];

// ── Recommendations ──────────────────────────────────────────────────────────

export const recommendationsData: Recommendation[] = [
  {
    id: "r6", findingId: "f6", priority: "medium", actionGroup: "eliminate_waste", actionType: "operational",
    title: "Audit Kelly Education Invoices Against Contract Terms",
    description: "Review all Kelly Education invoices from the past 12 months against the contracted 42% markup rate. Request credit for overcharges. Implement invoice verification workflow.",
    impact: "Recover ~$18,000 in overcharges and prevent future overpayment",
    effort: "easy", risk: "low", annualSavings: 18_000, quarterlySavings: 4_500, threeYearImpact: 54_000,
    status: "in_progress", nextStep: "Finance team reviewing last 12 months of invoices",
    owner: "Marcus Rodriguez", ownerRole: "Finance Analyst", targetDate: "2025-04-30", phaseId: "phase2",
    createdAt: "2025-03-16T12:00:00Z",
  },
  {
    id: "r8", findingId: "f4", priority: "medium", actionGroup: "eliminate_waste", actionType: "operational",
    title: "Investigate March Office Supply Spending Spike",
    description: "Conduct a line-item review of all March office supply purchases. Verify authorization and receipt for orders over $500. Implement purchase order approval thresholds.",
    impact: "Recover up to $12,500 and prevent unauthorized purchasing patterns",
    effort: "easy", risk: "low", annualSavings: 12_500, quarterlySavings: 3_125, threeYearImpact: 37_500,
    status: "not_started", nextStep: "Request March purchase order detail from Staples Business Advantage",
    owner: "Marcus Rodriguez", ownerRole: "Finance Analyst", targetDate: "2025-04-15", phaseId: "phase2",
    createdAt: "2025-03-16T12:00:00Z",
  },
  {
    id: "r2", findingId: "f2", priority: "high", actionGroup: "eliminate_waste", actionType: "contract",
    title: "Issue RFP for Custodial Services Before Contract Renewal",
    description: "Current CleanCorp contract expires August 2025. Issue a competitive RFP to at least 3 regional providers by May 2025. Use the $10.60/sq ft regional benchmark as a target rate.",
    impact: "Reduce facilities costs by $68,000 annually",
    effort: "moderate", risk: "medium", annualSavings: 68_000, quarterlySavings: 17_000, threeYearImpact: 204_000,
    status: "not_started", nextStep: "Draft RFP scope of work with facilities director by April 15",
    owner: "Sarah Chen", ownerRole: "CFO", targetDate: "2025-05-15", phaseId: "phase4",
    createdAt: "2025-03-16T12:00:00Z",
  },
  {
    id: "r3", findingId: "f1", priority: "high", actionGroup: "consolidate_tools", actionType: "operational",
    title: "Consolidate Math Platforms to IXL",
    description: "Cancel DreamBox and Khan Academy District licenses at renewal. Negotiate a district-wide IXL volume discount (target: $55/student vs current $68). Allocate $5,000 for teacher transition training.",
    impact: "Eliminate $52,000 in redundant math software licensing",
    effort: "moderate", risk: "low", annualSavings: 52_000, quarterlySavings: 13_000, threeYearImpact: 156_000,
    status: "completed", nextStep: "DreamBox cancellation confirmed. Khan Academy ends June 30.",
    owner: "Priya Patel", ownerRole: "Director of Technology", targetDate: "2025-06-30", phaseId: "phase3",
    createdAt: "2025-03-16T12:00:00Z",
  },
  {
    id: "r4", findingId: "f7", priority: "medium", actionGroup: "consolidate_tools", actionType: "behavioral",
    title: "Standardize Assessment Platform",
    description: "Evaluate NWEA MAP and Renaissance Star head-to-head with a teacher committee. Select one platform by June 2025. Cancel the other at next renewal cycle.",
    impact: "Reduce assessment tool costs by $32,000 annually",
    effort: "moderate", risk: "medium", annualSavings: 32_000, quarterlySavings: 8_000, threeYearImpact: 96_000,
    status: "in_progress", nextStep: "Teacher evaluation committee reviewing both platforms through April",
    owner: "Priya Patel", ownerRole: "Director of Technology", targetDate: "2025-06-30", phaseId: "phase3",
    createdAt: "2025-03-16T12:00:00Z",
  },
  {
    id: "r1", findingId: "f3", priority: "high", actionGroup: "consolidate_tools", actionType: "operational",
    title: "Standardize on a Single Student Information System",
    description: "Migrate all schools to either PowerSchool or Infinite Campus by end of FY2026. Recommend PowerSchool based on existing elementary adoption and broader feature set. Budget migration costs at $15,000 one-time.",
    impact: "Eliminate $62,000–$85,000 in redundant SIS licensing annually",
    effort: "hard", risk: "high", annualSavings: 72_000, quarterlySavings: 18_000, threeYearImpact: 216_000,
    status: "not_started", nextStep: "Schedule stakeholder meeting with IT and principals to evaluate SIS options",
    owner: "Priya Patel", ownerRole: "Director of Technology", targetDate: "2025-12-31", phaseId: "phase4",
    createdAt: "2025-03-16T12:00:00Z",
  },
  {
    id: "r9", findingId: "f9", priority: "low", actionGroup: "consolidate_tools", actionType: "contract",
    title: "Consolidate Background Check Providers",
    description: "Standardize on Checkr across HR and Transportation departments. Negotiate enterprise pricing for 500+ checks/year (target: $24/check).",
    impact: "Save $5,400 annually and simplify vendor management",
    effort: "easy", risk: "low", annualSavings: 5_400, quarterlySavings: 1_350, threeYearImpact: 16_200,
    status: "in_progress", nextStep: "Checkr enterprise pricing proposal received, under review",
    owner: "Marcus Rodriguez", ownerRole: "Finance Analyst", targetDate: "2025-04-30", phaseId: "phase3",
    createdAt: "2025-03-16T12:00:00Z",
  },
  {
    id: "r5", findingId: "f5", priority: "medium", actionGroup: "activate_existing", actionType: "behavioral",
    title: "Right-Size Canvas LMS to 200 Seats",
    description: "Reduce Canvas license count from 450 to 200 at the next renewal (July 2025). Launch a 60-day teacher engagement campaign to boost adoption before committing to final seat count.",
    impact: "Save $22,250 annually while maintaining active user coverage",
    effort: "easy", risk: "low", annualSavings: 22_250, quarterlySavings: 5_563, threeYearImpact: 66_750,
    status: "in_progress", nextStep: "Teacher adoption survey launched, tracking 30-day login rates",
    owner: "Priya Patel", ownerRole: "Director of Technology", targetDate: "2025-07-15", phaseId: "phase3",
    createdAt: "2025-03-16T12:00:00Z",
  },
  {
    id: "r7", findingId: "f8", priority: "low", actionGroup: "activate_existing", actionType: "behavioral",
    title: "Resolve ParentSquare Underutilization",
    description: "Survey the 9 non-adopting schools to understand barriers. Either commit to full district rollout with admin training or cancel and standardize on free alternatives (Remind).",
    impact: "Save $18,600/yr if cancelled or improve ROI with full adoption",
    effort: "easy", risk: "low", annualSavings: 18_600, quarterlySavings: 4_650, threeYearImpact: 55_800,
    status: "not_started", nextStep: "Send adoption barrier survey to 9 non-participating school principals",
    owner: "Sarah Chen", ownerRole: "CFO", targetDate: "2025-04-30", phaseId: "phase3",
    createdAt: "2025-03-16T12:00:00Z",
  },

  // License Optimization actions
  {
    id: "r10", findingId: "f11", priority: "high", actionGroup: "eliminate_waste", actionType: "contract",
    title: "Reduce Google Workspace Seats to Match Headcount",
    description: "Reduce Google Workspace license count from 1,200 to 850 (headcount + 30-seat buffer for contractors and seasonal staff). Contact Google for Education rep to adjust annual agreement at next billing cycle.",
    impact: "Eliminate $25,080 in annual overpayment for non-existent seats",
    effort: "easy", risk: "low", annualSavings: 25_080, quarterlySavings: 6_270, threeYearImpact: 75_240,
    status: "not_started", nextStep: "Pull current seat allocation report from Google Admin Console and confirm with HR headcount",
    owner: "Priya Patel", ownerRole: "Director of Technology", targetDate: "2025-05-01", phaseId: "phase3",
    createdAt: "2025-03-18T09:00:00Z",
  },
  {
    id: "r11", findingId: "f12", priority: "medium", actionGroup: "eliminate_waste", actionType: "contract",
    title: "Right-Size Microsoft 365 Licenses and Audit Usage",
    description: "Reduce M365 A3 seat count from 950 to 850 (headcount + buffer). Separately investigate the 50% active-user rate — 410 of 820 staff using the platform. Consider downgrading inactive users to A1 (free) tier.",
    impact: "Save $10,920/yr from seat reduction; additional savings possible from tier downgrade",
    effort: "easy", risk: "low", annualSavings: 10_920, quarterlySavings: 2_730, threeYearImpact: 32_760,
    status: "not_started", nextStep: "Export M365 90-day sign-in report and cross-reference with active staff directory",
    owner: "Priya Patel", ownerRole: "Director of Technology", targetDate: "2025-05-15", phaseId: "phase3",
    createdAt: "2025-03-18T09:00:00Z",
  },
];

// ── Optimization Phases ──────────────────────────────────────────────────────

export const optimizationPhases: OptimizationPhase[] = [
  {
    id: "phase1", phase: 1, title: "Discovery & Data Intake",
    description: "Collect and centralize all financial, procurement, and licensing data across the district.",
    status: "complete", progress: 100,
    actions: ["Upload purchase orders and payment history", "Collect software license inventory", "Gather vendor contracts and renewal dates", "Import budget vs. actuals reports"],
    outputs: ["6 data files processed (14,613 rows)", "187 vendors cataloged", "47 software tools identified", "Complete FY2025 spend baseline established"],
    estimatedSavings: 0, linkedActionIds: [],
  },
  {
    id: "phase2", phase: 2, title: "Spend & Contract Analysis",
    description: "Analyze vendor contracts, pricing, and spend patterns to identify overcharges and unfavorable terms.",
    status: "complete", progress: 100,
    actions: ["Benchmark vendor rates against regional averages", "Identify contracts with above-market pricing", "Flag invoice discrepancies against contract terms", "Map contract renewal timelines"],
    outputs: ["2 overcharge findings identified", "CleanCorp: 34% above market ($68,000 opportunity)", "Kelly Education: 10-point markup overage ($18,000 recovery)", "3 contracts expiring within 6 months flagged"],
    estimatedSavings: 86_000, linkedActionIds: ["r6", "r8"],
  },
  {
    id: "phase3", phase: 3, title: "Tool & Effectiveness Analysis",
    description: "Evaluate software and service utilization rates, identify overlapping tools, and measure ROI across departments.",
    status: "in_progress", progress: 72,
    actions: ["Map all software tools by function and department", "Cross-reference tools for feature overlap", "Analyze login and usage data per platform", "Calculate cost-per-active-user for each tool"],
    outputs: ["4 tool overlap findings (math, SIS, assessment, background checks)", "2 underutilization findings (Canvas LMS, ParentSquare)", "14 of 47 tools flagged as underutilized", "22 tools with unknown or unmeasured ROI"],
    estimatedSavings: 238_250, linkedActionIds: ["r3", "r4", "r9", "r5", "r7", "r10", "r11"],
  },
  {
    id: "phase4", phase: 4, title: "Optimization Strategy",
    description: "Develop a prioritized action plan with specific savings targets, timelines, and owners for each recommendation.",
    status: "in_progress", progress: 35,
    actions: ["Prioritize recommendations by savings and effort", "Assign action owners and deadlines", "Create vendor negotiation playbooks", "Build consolidation migration plans"],
    outputs: ["9 recommendations generated with owners assigned", "4 quick wins identified ($54,550 combined)", "3 moderate-effort initiatives ($152,000 combined)", "2 strategic initiatives ($140,000 combined)"],
    estimatedSavings: 348_700, linkedActionIds: ["r2", "r1"],
  },
  {
    id: "phase5", phase: 5, title: "Ongoing Monitoring",
    description: "Track implementation progress, measure realized savings, and continuously scan for new optimization opportunities.",
    status: "not_started", progress: 0,
    actions: ["Track recommendation implementation status", "Measure realized vs. projected savings", "Monitor vendor spend for new anomalies", "Re-evaluate tool utilization quarterly"],
    outputs: ["Monthly savings tracking dashboard", "Automated spend anomaly alerts", "Quarterly optimization review reports", "Continuous vendor benchmark updates"],
    estimatedSavings: 0, linkedActionIds: [],
  },
];

// ── Computed Savings Narrative ────────────────────────────────────────────────

export function computeSavingsNarrative(): SavingsNarrative {
  const completed = recommendationsData.filter((r) => r.status === "completed");
  const inProgress = recommendationsData.filter((r) => r.status === "in_progress");
  const remaining = recommendationsData.filter((r) => r.status === "not_started");
  const realizedSavings = completed.reduce((s, r) => s + r.annualSavings, 0);
  const inProgressSavings = inProgress.reduce((s, r) => s + r.annualSavings, 0);
  const remainingSavings = remaining.reduce((s, r) => s + r.annualSavings, 0);
  const overallProgress = Math.round(optimizationPhases.reduce((sum, p) => sum + p.progress, 0) / optimizationPhases.length);
  return {
    totalSpend: dashboardMetrics.totalSpend,
    potentialSavings: realizedSavings + inProgressSavings + remainingSavings,
    realizedSavings, inProgressSavings, remainingSavings,
    actionsTotal: recommendationsData.length,
    actionsCompleted: completed.length,
    actionsInProgress: inProgress.length,
    optimizationProgress: overallProgress,
  };
}

// ── Vendors ──────────────────────────────────────────────────────────────────

export const vendorsData: Vendor[] = [
  { id: "v1", name: "Pearson Education", category: "Curriculum & Materials", totalSpend: 285_000, transactionCount: 42, departments: ["Curriculum & Instruction", "Special Education"], contractEnd: "2026-06-30", trend: "up", trendPercent: 8, flags: [] },
  { id: "v2", name: "Aramark Food Services", category: "Food Services", totalSpend: 234_000, transactionCount: 156, departments: ["Food Services"], contractEnd: "2025-12-31", trend: "stable", trendPercent: 2, flags: [] },
  { id: "v3", name: "Google Workspace for Education", category: "Software & Licenses", totalSpend: 178_500, transactionCount: 4, departments: ["Technology"], contractEnd: "2026-01-15", trend: "stable", trendPercent: 0, flags: [] },
  { id: "v4", name: "First Student Transportation", category: "Transportation", totalSpend: 165_000, transactionCount: 24, departments: ["Transportation"], contractEnd: "2026-08-15", trend: "up", trendPercent: 12, flags: [] },
  { id: "v5", name: "IXL Learning", category: "Software & Licenses", totalSpend: 142_800, transactionCount: 3, departments: ["Curriculum & Instruction"], trend: "stable", trendPercent: 0, flags: [{ type: "overlap", label: "Overlaps with DreamBox, Khan Academy" }] },
  { id: "v6", name: "CleanCorp Services", category: "Facilities & Maintenance", totalSpend: 138_000, transactionCount: 12, departments: ["Facilities & Operations"], contractEnd: "2025-08-31", trend: "stable", trendPercent: 1, flags: [{ type: "overcharge", label: "34% above market rate" }, { type: "expiring", label: "Contract expires Aug 2025" }] },
  { id: "v7", name: "Scholastic Inc.", category: "Curriculum & Materials", totalSpend: 142_000, transactionCount: 38, departments: ["Curriculum & Instruction", "Library Services"], trend: "down", trendPercent: 5, flags: [] },
  { id: "v8", name: "CDW Government", category: "Technology", totalSpend: 128_500, transactionCount: 67, departments: ["Technology", "Administration"], trend: "up", trendPercent: 15, flags: [] },
  { id: "v9", name: "Kelly Education", category: "Staffing & Substitutes", totalSpend: 118_000, transactionCount: 1_200, departments: ["Human Resources"], trend: "up", trendPercent: 8, flags: [{ type: "overcharge", label: "Markup exceeds contract terms" }] },
  { id: "v10", name: "PowerSchool", category: "Software & Licenses", totalSpend: 85_000, transactionCount: 2, departments: ["Technology"], contractEnd: "2026-07-01", trend: "stable", trendPercent: 0, flags: [{ type: "overlap", label: "Overlaps with Infinite Campus" }] },
  { id: "v11", name: "Infinite Campus", category: "Software & Licenses", totalSpend: 62_000, transactionCount: 2, departments: ["Technology"], contractEnd: "2025-12-31", trend: "stable", trendPercent: 0, flags: [{ type: "overlap", label: "Overlaps with PowerSchool" }] },
  { id: "v12", name: "DreamBox Learning", category: "Software & Licenses", totalSpend: 48_500, transactionCount: 1, departments: ["Curriculum & Instruction"], trend: "down", trendPercent: 3, flags: [{ type: "overlap", label: "Overlaps with IXL" }, { type: "underutilized", label: "15 active teachers" }] },
  { id: "v13", name: "Instructure (Canvas)", category: "Software & Licenses", totalSpend: 40_050, transactionCount: 1, departments: ["Technology"], contractEnd: "2025-07-15", trend: "stable", trendPercent: 0, flags: [{ type: "underutilized", label: "28% seat utilization" }, { type: "expiring", label: "Contract expires Jul 2025" }] },
  { id: "v14", name: "NWEA", category: "Software & Licenses", totalSpend: 45_000, transactionCount: 2, departments: ["Curriculum & Instruction"], trend: "stable", trendPercent: 0, flags: [{ type: "overlap", label: "Overlaps with Renaissance Star" }] },
  { id: "v15", name: "Renaissance Learning", category: "Software & Licenses", totalSpend: 32_000, transactionCount: 1, departments: ["Curriculum & Instruction"], trend: "stable", trendPercent: 0, flags: [{ type: "overlap", label: "Overlaps with NWEA MAP" }] },
  { id: "v16", name: "Staples Business Advantage", category: "Administrative & Other", totalSpend: 58_400, transactionCount: 245, departments: ["Administration", "All Schools"], trend: "up", trendPercent: 32, flags: [] },
  { id: "v17", name: "ParentSquare", category: "Software & Licenses", totalSpend: 28_000, transactionCount: 1, departments: ["Communications"], trend: "stable", trendPercent: 0, flags: [{ type: "underutilized", label: "3 of 12 schools active" }] },
  { id: "v18", name: "Follett School Solutions", category: "Curriculum & Materials", totalSpend: 96_400, transactionCount: 28, departments: ["Library Services", "Curriculum & Instruction"], trend: "down", trendPercent: 4, flags: [] },
  { id: "v19", name: "Khan Academy", category: "Software & Licenses", totalSpend: 22_500, transactionCount: 1, departments: ["Curriculum & Instruction"], trend: "stable", trendPercent: 0, flags: [{ type: "overlap", label: "Overlaps with IXL" }] },
  { id: "v20", name: "Xerox", category: "Administrative & Other", totalSpend: 24_000, transactionCount: 12, departments: ["Administration"], trend: "up", trendPercent: 12, flags: [] },
];

// ── Reports ──────────────────────────────────────────────────────────────────

export const reportsData: Report[] = [
  { id: "rpt1", title: "FY2025 Executive Budget Summary", type: "executive_summary", status: "ready", summary: "Comprehensive analysis of Riverside USD's FY2025 expenditures across all departments. Identified $348,700 in potential annual savings through vendor consolidation, contract renegotiation, and license right-sizing.", createdAt: "2025-03-17T16:00:00Z", pageCount: 12 },
  { id: "rpt2", title: "Software & License Audit", type: "software_audit", status: "ready", summary: "Detailed review of 47 active software licenses totaling $892,000. Found 4 instances of overlapping tools and 3 underutilized platforms. Recommended consolidation could save $174,850 annually.", createdAt: "2025-03-17T14:30:00Z", pageCount: 8 },
  { id: "rpt3", title: "Vendor Consolidation Opportunities", type: "vendor_analysis", status: "ready", summary: "Analysis of 187 active vendors identified 6 consolidation opportunities across curriculum, assessment, and administrative categories.", createdAt: "2025-03-16T10:00:00Z", pageCount: 6 },
  { id: "rpt4", title: "Q3 Budget Variance Analysis", type: "budget_variance", status: "generating", summary: "Comparing planned vs. actual expenditures for Q3 FY2025 across all departments and fund sources...", createdAt: "2025-03-17T17:15:00Z" },
];

// ── Copilot ──────────────────────────────────────────────────────────────────

export const suggestedPrompts = [
  "Which tools have the lowest utilization rates?",
  "What are our top 3 savings opportunities this quarter?",
  "Show me vendors with contracts expiring in the next 90 days",
  "How does our custodial spending compare to similar districts?",
  "Which departments have the highest year-over-year spending increase?",
  "What is the ROI on our current software investments?",
];

export const sampleConversation: CopilotMessage[] = [
  { id: "m1", role: "user", content: "Which tools have the lowest utilization rates?", timestamp: "2025-03-17T14:00:00Z" },
  { id: "m2", role: "assistant", content: "Based on your uploaded data, here are the tools with the lowest utilization:\n\n1. **Canvas LMS** — 28% seat utilization (127 of 450 seats active). You're paying $40,050/yr. Right-sizing to 200 seats would save **$22,250/yr**.\n\n2. **ParentSquare** — Active in only 3 of 12 schools (25%). Annual cost: $28,000. Full adoption or cancellation would save **$18,600/yr**.\n\n3. **DreamBox Learning** — Only 15 active teachers district-wide. Usage is concentrated on IXL instead. Cancellation would save **$48,500/yr**.\n\nTotal recoverable spend from underutilized tools: **$89,350/yr**.\n\nThese are tools your district is already paying for but not getting value from. Each one represents either an activation opportunity or an elimination target.", sources: [{ type: "finding", label: "Canvas LMS at 28% Adoption", id: "f5" }, { type: "finding", label: "ParentSquare Low Engagement", id: "f8" }, { type: "finding", label: "Duplicate Math Platforms", id: "f1" }], timestamp: "2025-03-17T14:00:05Z" },
];
