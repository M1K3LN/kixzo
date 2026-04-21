# Kixzo

AI-powered financial and operations analysis for K-12 schools and districts. Upload budget data, surface findings on waste and vendor overlap, and get actionable cost-saving recommendations.

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Stack

- **Next.js 16** (App Router, TypeScript)
- **Tailwind CSS 4** for styling
- **Recharts** for data visualization
- **Lucide React** for icons
- **react-dropzone** for file uploads

## Structure

```
src/
  app/
    dashboard/         Summary metrics and charts
    upload/            File upload with drag-and-drop
    findings/          AI-identified issues with filtering
    recommendations/   Grouped actionable savings
    vendors/           Searchable vendor table with detail panel
    reports/           Generated reports with templates
    copilot/           AI chat interface
    settings/          Organization, users, notifications, billing
  components/
    layout/            Sidebar navigation
    ui/                Card, Badge, Button, StatCard, PageHeader, EmptyState
  data/                Mock data (typed, realistic school finance data)
  lib/                 Utilities (cn, format)
  types/               Domain type definitions
docs/
  PRD.md               Product requirements
  roadmap.md           Feature roadmap
  schema.md            Data schema
```
