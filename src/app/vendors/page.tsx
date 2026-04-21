"use client";

import { useState } from "react";
import {
  Search,
  ArrowUpRight,
  ArrowDownRight,
  Minus,
  AlertTriangle,
  Building2,
  X,
} from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { PageHeader } from "@/components/ui/page-header";
import { StatCard } from "@/components/ui/stat-card";
import { formatCurrency, formatNumber, formatDate } from "@/lib/format";
import { vendorsData } from "@/data/mock-data";
import type { Vendor } from "@/types";

const trendIcons = {
  up: ArrowUpRight,
  down: ArrowDownRight,
  stable: Minus,
};

const trendColors = {
  up: "text-red-500",
  down: "text-kixzo-green-600",
  stable: "text-zinc-400",
};

const flagColors: Record<string, string> = {
  overlap: "bg-kixzo-orange-50 text-kixzo-orange-700",
  overcharge: "bg-red-50 text-red-700",
  expiring: "bg-amber-50 text-amber-700",
  underutilized: "bg-kixzo-blue-50 text-kixzo-blue-700",
};

export default function VendorsPage() {
  const [search, setSearch] = useState("");
  const [selectedVendor, setSelectedVendor] = useState<Vendor | null>(null);

  const filtered = vendorsData.filter((v) =>
    v.name.toLowerCase().includes(search.toLowerCase()) ||
    v.category.toLowerCase().includes(search.toLowerCase())
  );

  const flaggedCount = vendorsData.filter((v) => v.flags.length > 0).length;
  const totalSpend = vendorsData.reduce((sum, v) => sum + v.totalSpend, 0);

  return (
    <div className="space-y-6">
      <div>
        <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-kixzo-orange-600">
          <div className="h-2 w-2 rounded-full bg-kixzo-orange-500" />
          Analysis
        </div>
        <PageHeader
          title="Vendor Intelligence"
          description={`${vendorsData.length} active vendors across all departments`}
        />
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <StatCard
          label="Total Vendor Spend"
          value={formatCurrency(totalSpend)}
          detail="FY2025 year-to-date"
          icon={Building2}
          accent="bg-kixzo-blue-600"
        />
        <StatCard
          label="Active Vendors"
          value={vendorsData.length.toString()}
          detail={`${new Set(vendorsData.map((v) => v.category)).size} categories`}
          icon={Building2}
          accent="bg-kixzo-blue-600"
        />
        <StatCard
          label="Flagged for Review"
          value={flaggedCount.toString()}
          detail="Overlap, overcharge, or underutilized"
          icon={AlertTriangle}
          accent="bg-kixzo-orange-500"
        />
      </div>

      <div className="relative">
        <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-400" />
        <input
          type="text"
          placeholder="Search vendors by name or category..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full rounded-lg border border-zinc-200 bg-white py-2.5 pl-10 pr-4 text-sm text-zinc-900 placeholder:text-zinc-400 focus:border-zinc-300 focus:outline-none focus:ring-2 focus:ring-zinc-100"
        />
      </div>

      <div className="flex gap-6">
        <Card className="min-w-0 flex-1">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-zinc-100 text-left">
                  <th className="px-5 py-3 text-xs font-medium text-zinc-400">Vendor</th>
                  <th className="px-5 py-3 text-xs font-medium text-zinc-400">Category</th>
                  <th className="px-5 py-3 text-right text-xs font-medium text-zinc-400">Spend</th>
                  <th className="px-5 py-3 text-right text-xs font-medium text-zinc-400">Txns</th>
                  <th className="px-5 py-3 text-right text-xs font-medium text-zinc-400">Trend</th>
                  <th className="px-5 py-3 text-xs font-medium text-zinc-400">Flags</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-zinc-50">
                {filtered.map((vendor) => {
                  const TrendIcon = trendIcons[vendor.trend];
                  return (
                    <tr
                      key={vendor.id}
                      className={`cursor-pointer transition-colors hover:bg-zinc-50 ${
                        selectedVendor?.id === vendor.id ? "bg-zinc-50" : ""
                      }`}
                      onClick={() => setSelectedVendor(vendor)}
                    >
                      <td className="px-5 py-3">
                        <span className="font-medium text-zinc-900">{vendor.name}</span>
                      </td>
                      <td className="px-5 py-3 text-zinc-500">{vendor.category}</td>
                      <td className="px-5 py-3 text-right font-medium tabular-nums text-zinc-900">
                        {formatCurrency(vendor.totalSpend)}
                      </td>
                      <td className="px-5 py-3 text-right tabular-nums text-zinc-500">
                        {formatNumber(vendor.transactionCount)}
                      </td>
                      <td className="px-5 py-3">
                        <div className={`flex items-center justify-end gap-1 text-xs ${trendColors[vendor.trend]}`}>
                          <TrendIcon className="h-3.5 w-3.5" />
                          {vendor.trendPercent > 0 && `${vendor.trendPercent}%`}
                        </div>
                      </td>
                      <td className="px-5 py-3">
                        <div className="flex gap-1">
                          {vendor.flags.map((flag, i) => (
                            <span
                              key={i}
                              className={`rounded-full px-2 py-0.5 text-[11px] font-medium ${flagColors[flag.type]}`}
                            >
                              {flag.type}
                            </span>
                          ))}
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
          {filtered.length === 0 && (
            <div className="py-12 text-center text-sm text-zinc-400">
              No vendors match your search.
            </div>
          )}
        </Card>

        {selectedVendor && (
          <Card className="w-80 shrink-0">
            <CardContent className="p-5">
              <div className="flex items-start justify-between">
                <h3 className="text-sm font-semibold text-zinc-900">
                  {selectedVendor.name}
                </h3>
                <button
                  onClick={() => setSelectedVendor(null)}
                  className="rounded p-1 text-zinc-300 hover:bg-zinc-100 hover:text-zinc-500"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              </div>
              <p className="mt-0.5 text-xs text-zinc-400">{selectedVendor.category}</p>

              <div className="mt-5 space-y-4">
                <div>
                  <p className="text-xs text-zinc-400">Total Spend</p>
                  <p className="text-lg font-semibold text-zinc-900">
                    {formatCurrency(selectedVendor.totalSpend)}
                  </p>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <p className="text-xs text-zinc-400">Transactions</p>
                    <p className="text-sm font-medium text-zinc-900">
                      {formatNumber(selectedVendor.transactionCount)}
                    </p>
                  </div>
                  <div>
                    <p className="text-xs text-zinc-400">YoY Trend</p>
                    <p className={`flex items-center gap-1 text-sm font-medium ${trendColors[selectedVendor.trend]}`}>
                      {(() => { const TI = trendIcons[selectedVendor.trend]; return <TI className="h-3.5 w-3.5" />; })()}
                      {selectedVendor.trendPercent}%
                    </p>
                  </div>
                </div>

                {selectedVendor.contractEnd && (
                  <div>
                    <p className="text-xs text-zinc-400">Contract Ends</p>
                    <p className="text-sm font-medium text-zinc-900">
                      {formatDate(selectedVendor.contractEnd)}
                    </p>
                  </div>
                )}

                <div>
                  <p className="text-xs text-zinc-400">Departments</p>
                  <div className="mt-1 flex flex-wrap gap-1">
                    {selectedVendor.departments.map((dept) => (
                      <span key={dept} className="rounded bg-zinc-100 px-2 py-0.5 text-xs text-zinc-600">
                        {dept}
                      </span>
                    ))}
                  </div>
                </div>

                {selectedVendor.flags.length > 0 && (
                  <div>
                    <p className="text-xs text-zinc-400">Flags</p>
                    <div className="mt-1 space-y-1.5">
                      {selectedVendor.flags.map((flag, i) => (
                        <div key={i} className={`rounded-lg px-3 py-2 text-xs ${flagColors[flag.type]}`}>
                          {flag.label}
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
}
