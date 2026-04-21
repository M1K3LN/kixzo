# Kixzo - Product Requirements Document

## Vision

Kixzo is an AI-powered financial and operations analysis platform for K-12 schools and districts. Think "Rocket Money for school budgets" — it ingests financial data, identifies waste, flags software overlap, and recommends cost-saving actions.

## Problem

Schools and districts waste millions annually on:
- Redundant software licenses (e.g., 3 different math apps across grades)
- Vendor overcharges vs. contract terms
- Underutilized subscriptions and services
- Budget misallocations that go unnoticed year-over-year

Most school business officers lack the tools and time to systematically audit spend.

## Target Users

- **School Business Officers / CFOs** — primary user, responsible for budgets
- **Superintendents** — executive view of financial health
- **IT Directors** — software license and vendor oversight

## MVP Scope

### Core Flows

1. **Upload** — User uploads financial data (CSV/Excel): purchase orders, vendor invoices, software licenses, budget reports
2. **Analysis** — AI processes the data, categorizes spend, and identifies patterns
3. **Dashboard** — Summary view of total spend, top vendors, category breakdown, trend lines
4. **Findings** — Specific issues discovered: duplicates, overcharges, anomalies, underutilization
5. **Recommendations** — Actionable suggestions ranked by potential savings

### Out of Scope (MVP)

- Multi-user / auth
- Real-time integrations with accounting systems
- Automated vendor negotiations
- Mobile app

## Success Metrics

- User can go from upload to actionable insights in < 5 minutes
- At least 3 meaningful findings per uploaded dataset
- Demo-ready UI that conveys trust and competence

## Technical Approach

- Next.js full-stack application
- Claude API for intelligent analysis of financial data
- File parsing (CSV/Excel) on upload
- Local SQLite database for MVP persistence
- Recharts for data visualization
