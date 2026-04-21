import { cn } from "@/lib/cn";

export function StatCard({
  label,
  value,
  detail,
  icon: Icon,
  accent = "bg-blue-500",
}: {
  label: string;
  value: string;
  detail?: string;
  icon: React.ComponentType<{ className?: string }>;
  accent?: string;
}) {
  return (
    <div className="rounded-xl border border-zinc-200 bg-white px-5 py-5">
      <div className="flex items-center gap-3">
        <div className={cn("rounded-lg p-2", accent)}>
          <Icon className="h-4 w-4 text-white" />
        </div>
        <span className="text-sm text-zinc-500">{label}</span>
      </div>
      <p className="mt-3 text-2xl font-semibold tracking-tight text-zinc-900">
        {value}
      </p>
      {detail && (
        <p className="mt-0.5 text-xs text-zinc-400">{detail}</p>
      )}
    </div>
  );
}
