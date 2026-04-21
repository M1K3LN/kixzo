"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  UploadCloud,
  LayoutDashboard,
  ScanSearch,
  Target,
  Building2,
  FileBarChart,
  MessageSquare,
  Settings,
  Route,
  Presentation,
} from "lucide-react";
import { cn } from "@/lib/cn";

const systemFlow = [
  {
    label: "CURRENT STATE",
    items: [
      { href: "/dashboard", label: "Overview", icon: LayoutDashboard },
      { href: "/upload", label: "Data Intake", icon: UploadCloud },
    ],
  },
  {
    label: "ANALYSIS",
    items: [
      { href: "/findings", label: "Analysis Engine", icon: ScanSearch },
      { href: "/vendors", label: "Vendor Intelligence", icon: Building2 },
    ],
  },
  {
    label: "OUTCOMES",
    items: [
      { href: "/recommendations", label: "Action Plan", icon: Target },
      { href: "/optimization", label: "Optimization Plan", icon: Route },
      { href: "/reports", label: "Reports", icon: FileBarChart },
      { href: "/board-summary", label: "Board Summary", icon: Presentation },
    ],
  },
];

const utilityNav = [
  { href: "/copilot", label: "AI Copilot", icon: MessageSquare },
  { href: "/settings", label: "Settings", icon: Settings },
];

function NavItem({
  href,
  label,
  icon: Icon,
  isActive,
}: {
  href: string;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
  isActive: boolean;
}) {
  return (
    <Link
      href={href}
      className={cn(
        "flex items-center gap-2.5 rounded-lg px-3 py-2 text-[13px] font-medium transition-colors",
        isActive
          ? "bg-zinc-900 text-white"
          : "text-zinc-600 hover:bg-zinc-100 hover:text-zinc-900"
      )}
    >
      <Icon className="h-4 w-4" />
      {label}
    </Link>
  );
}

export function Sidebar() {
  const pathname = usePathname();

  const isActive = (href: string) =>
    pathname === href || (href !== "/" && pathname.startsWith(href));

  return (
    <aside className="fixed inset-y-0 left-0 z-50 flex w-60 flex-col border-r border-zinc-200 bg-white">
      {/* Logo */}
      <div className="flex h-14 items-center gap-2.5 border-b border-zinc-200 px-5">
        <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-kixzo-orange-500">
          <span className="text-sm font-bold text-white">K</span>
        </div>
        <span className="text-base font-semibold tracking-tight text-zinc-900">
          kixzo
        </span>
      </div>

      {/* System Flow Navigation */}
      <nav className="flex-1 overflow-y-auto px-3 py-3">
        {systemFlow.map((group) => (
          <div key={group.label} className="mb-4">
            <p className="mb-1.5 px-3 text-[10px] font-semibold uppercase tracking-widest text-zinc-400">
              {group.label}
            </p>
            <div className="space-y-0.5">
              {group.items.map((item) => (
                <NavItem
                  key={item.href}
                  {...item}
                  isActive={isActive(item.href)}
                />
              ))}
            </div>
          </div>
        ))}

        <div className="my-2 border-t border-zinc-100" />

        <div className="space-y-0.5">
          {utilityNav.map((item) => (
            <NavItem
              key={item.href}
              {...item}
              isActive={isActive(item.href)}
            />
          ))}
        </div>
      </nav>

      {/* District Context */}
      <div className="border-t border-zinc-200 p-3">
        <div className="rounded-lg bg-zinc-50 px-3.5 py-3">
          <p className="text-xs font-medium text-zinc-700">Riverside USD</p>
          <p className="mt-0.5 text-[11px] text-zinc-400">
            FY2025 &middot; 12 schools &middot; 187 vendors
          </p>
        </div>
      </div>
    </aside>
  );
}
