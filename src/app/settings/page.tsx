"use client";

import { useState } from "react";
import {
  Building,
  Database,
  Users,
  Bell,
  Shield,
  CreditCard,
  ChevronRight,
} from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { PageHeader } from "@/components/ui/page-header";
import { Button } from "@/components/ui/button";

type SettingsTab =
  | "organization"
  | "data_sources"
  | "users"
  | "notifications"
  | "security"
  | "billing";

const tabs: { key: SettingsTab; label: string; icon: React.ComponentType<{ className?: string }> }[] = [
  { key: "organization", label: "Organization", icon: Building },
  { key: "data_sources", label: "Data Sources", icon: Database },
  { key: "users", label: "Users & Roles", icon: Users },
  { key: "notifications", label: "Notifications", icon: Bell },
  { key: "security", label: "Security", icon: Shield },
  { key: "billing", label: "Billing", icon: CreditCard },
];

function FieldGroup({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <label className="text-xs font-medium text-zinc-500">{label}</label>
      <div className="mt-1.5">{children}</div>
    </div>
  );
}

function TextInput({
  defaultValue,
  placeholder,
}: {
  defaultValue?: string;
  placeholder?: string;
}) {
  return (
    <input
      type="text"
      defaultValue={defaultValue}
      placeholder={placeholder}
      className="w-full rounded-lg border border-zinc-200 bg-white px-3 py-2 text-sm text-zinc-900 placeholder:text-zinc-400 focus:border-zinc-300 focus:outline-none focus:ring-2 focus:ring-zinc-100"
    />
  );
}

function ToggleRow({
  label,
  description,
  defaultChecked = false,
}: {
  label: string;
  description: string;
  defaultChecked?: boolean;
}) {
  const [checked, setChecked] = useState(defaultChecked);
  return (
    <div className="flex items-center justify-between gap-4 py-3">
      <div>
        <p className="text-sm font-medium text-zinc-900">{label}</p>
        <p className="text-xs text-zinc-400">{description}</p>
      </div>
      <button
        onClick={() => setChecked(!checked)}
        className={`relative inline-flex h-5 w-9 shrink-0 items-center rounded-full transition-colors ${
          checked ? "bg-zinc-900" : "bg-zinc-200"
        }`}
      >
        <span
          className={`inline-block h-3.5 w-3.5 rounded-full bg-white transition-transform ${
            checked ? "translate-x-4" : "translate-x-0.5"
          }`}
        />
      </button>
    </div>
  );
}

function OrganizationSettings() {
  return (
    <div className="space-y-6">
      <div>
        <h3 className="text-sm font-semibold text-zinc-900">District Information</h3>
        <p className="text-xs text-zinc-400">Basic information about your school district</p>
      </div>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <FieldGroup label="District Name">
          <TextInput defaultValue="Riverside Unified School District" />
        </FieldGroup>
        <FieldGroup label="State">
          <TextInput defaultValue="California" />
        </FieldGroup>
        <FieldGroup label="Number of Schools">
          <TextInput defaultValue="12" />
        </FieldGroup>
        <FieldGroup label="Fiscal Year">
          <TextInput defaultValue="FY2025 (Jul 2024 - Jun 2025)" />
        </FieldGroup>
        <FieldGroup label="Primary Contact">
          <TextInput defaultValue="Sarah Chen, CFO" />
        </FieldGroup>
        <FieldGroup label="Contact Email">
          <TextInput defaultValue="s.chen@riverside-usd.org" />
        </FieldGroup>
      </div>
      <div className="flex justify-end">
        <Button size="sm">Save Changes</Button>
      </div>
    </div>
  );
}

function DataSourcesSettings() {
  const sources = [
    { name: "QuickBooks Online", status: "Not connected", connected: false },
    { name: "Munis ERP", status: "Not connected", connected: false },
    { name: "Sage Intacct", status: "Not connected", connected: false },
    { name: "Google Sheets", status: "Not connected", connected: false },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h3 className="text-sm font-semibold text-zinc-900">Integrations</h3>
        <p className="text-xs text-zinc-400">
          Connect your accounting system for automatic data syncing
        </p>
      </div>
      <div className="space-y-2">
        {sources.map((source) => (
          <div
            key={source.name}
            className="flex items-center justify-between rounded-lg border border-zinc-200 bg-white px-4 py-3"
          >
            <div>
              <p className="text-sm font-medium text-zinc-900">{source.name}</p>
              <p className="text-xs text-zinc-400">{source.status}</p>
            </div>
            <Button variant="secondary" size="sm">
              Connect
            </Button>
          </div>
        ))}
      </div>
      <div className="rounded-lg bg-zinc-50 px-4 py-3">
        <p className="text-xs text-zinc-500">
          Direct integrations are coming soon. For now, upload CSV or Excel exports from your accounting system.
        </p>
      </div>
    </div>
  );
}

function UsersSettings() {
  const users = [
    { name: "Sarah Chen", email: "s.chen@riverside-usd.org", role: "Admin" },
    { name: "Marcus Rodriguez", email: "m.rodriguez@riverside-usd.org", role: "Viewer" },
    { name: "Priya Patel", email: "p.patel@riverside-usd.org", role: "Viewer" },
  ];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-sm font-semibold text-zinc-900">Team Members</h3>
          <p className="text-xs text-zinc-400">Manage who has access to Kixzo</p>
        </div>
        <Button size="sm">Invite User</Button>
      </div>
      <div className="space-y-2">
        {users.map((user) => (
          <div
            key={user.email}
            className="flex items-center justify-between rounded-lg border border-zinc-200 bg-white px-4 py-3"
          >
            <div>
              <p className="text-sm font-medium text-zinc-900">{user.name}</p>
              <p className="text-xs text-zinc-400">{user.email}</p>
            </div>
            <span className="rounded-full bg-zinc-100 px-2.5 py-0.5 text-xs font-medium text-zinc-600">
              {user.role}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

function NotificationsSettings() {
  return (
    <div className="space-y-6">
      <div>
        <h3 className="text-sm font-semibold text-zinc-900">Notification Preferences</h3>
        <p className="text-xs text-zinc-400">Configure how and when you receive alerts</p>
      </div>
      <div className="divide-y divide-zinc-100">
        <ToggleRow
          label="New findings"
          description="Get notified when AI analysis discovers new issues"
          defaultChecked={true}
        />
        <ToggleRow
          label="Report ready"
          description="Notification when a generated report is complete"
          defaultChecked={true}
        />
        <ToggleRow
          label="Contract expiration alerts"
          description="Reminders 90, 60, and 30 days before vendor contracts expire"
          defaultChecked={true}
        />
        <ToggleRow
          label="Weekly digest"
          description="Summary email of new findings and recommendations"
          defaultChecked={false}
        />
        <ToggleRow
          label="Spending anomalies"
          description="Real-time alerts for unusual spending patterns"
          defaultChecked={true}
        />
      </div>
    </div>
  );
}

function SecuritySettings() {
  return (
    <div className="space-y-6">
      <div>
        <h3 className="text-sm font-semibold text-zinc-900">Security & Compliance</h3>
        <p className="text-xs text-zinc-400">Manage security settings for your organization</p>
      </div>
      <div className="space-y-4">
        <div className="rounded-lg border border-zinc-200 bg-white p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-zinc-900">Single Sign-On (SSO)</p>
              <p className="text-xs text-zinc-400">Connect your identity provider</p>
            </div>
            <Button variant="secondary" size="sm">Configure</Button>
          </div>
        </div>
        <div className="rounded-lg border border-zinc-200 bg-white p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-zinc-900">Two-Factor Authentication</p>
              <p className="text-xs text-zinc-400">Require 2FA for all team members</p>
            </div>
            <Button variant="secondary" size="sm">Enable</Button>
          </div>
        </div>
        <div className="rounded-lg border border-emerald-200 bg-emerald-50/50 p-4">
          <p className="text-sm font-medium text-emerald-800">Data Encryption</p>
          <p className="mt-0.5 text-xs text-emerald-600">
            All data is encrypted at rest (AES-256) and in transit (TLS 1.3). SOC 2 Type II compliant.
          </p>
        </div>
      </div>
    </div>
  );
}

function BillingSettings() {
  return (
    <div className="space-y-6">
      <div>
        <h3 className="text-sm font-semibold text-zinc-900">Plan & Billing</h3>
        <p className="text-xs text-zinc-400">Manage your subscription and payment details</p>
      </div>
      <div className="rounded-xl border border-zinc-200 bg-white p-5">
        <div className="flex items-center justify-between">
          <div>
            <span className="rounded-full bg-zinc-900 px-2.5 py-0.5 text-xs font-medium text-white">
              Pro Plan
            </span>
            <p className="mt-2 text-2xl font-semibold text-zinc-900">
              $299<span className="text-sm font-normal text-zinc-400">/month</span>
            </p>
            <p className="mt-0.5 text-xs text-zinc-400">Billed annually. Renews Jan 2026.</p>
          </div>
          <Button variant="secondary" size="sm">Manage Plan</Button>
        </div>
      </div>
      <div className="rounded-lg bg-zinc-50 px-4 py-3">
        <p className="text-xs text-zinc-500">
          Includes unlimited uploads, AI analysis, all report types, and up to 10 team members.
          Need more? Contact sales for Enterprise pricing.
        </p>
      </div>
    </div>
  );
}

const settingsPanels: Record<SettingsTab, React.ComponentType> = {
  organization: OrganizationSettings,
  data_sources: DataSourcesSettings,
  users: UsersSettings,
  notifications: NotificationsSettings,
  security: SecuritySettings,
  billing: BillingSettings,
};

export default function SettingsPage() {
  const [activeTab, setActiveTab] = useState<SettingsTab>("organization");
  const ActivePanel = settingsPanels[activeTab];

  return (
    <div className="space-y-6">
      <PageHeader
        title="Settings"
        description="Manage your organization and account preferences"
      />

      <div className="flex gap-8">
        {/* Tab Navigation */}
        <nav className="w-48 shrink-0 space-y-0.5">
          {tabs.map((tab) => (
            <button
              key={tab.key}
              onClick={() => setActiveTab(tab.key)}
              className={`flex w-full items-center gap-2.5 rounded-lg px-3 py-2 text-left text-sm transition-colors ${
                activeTab === tab.key
                  ? "bg-zinc-100 font-medium text-zinc-900"
                  : "text-zinc-500 hover:bg-zinc-50 hover:text-zinc-700"
              }`}
            >
              <tab.icon className="h-4 w-4" />
              {tab.label}
            </button>
          ))}
        </nav>

        {/* Content */}
        <Card className="min-w-0 flex-1">
          <CardContent className="p-6">
            <ActivePanel />
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
