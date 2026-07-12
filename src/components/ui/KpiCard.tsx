import type { ReactNode } from "react";
import { cn } from "../../utils/cn";

export function KpiCard({
  label,
  value,
  icon,
  hint,
  tone = "default"
}: {
  label: string;
  value: string | number;
  icon: ReactNode;
  hint?: string;
  tone?: "default" | "warning" | "danger" | "success";
}) {
  const toneRing = {
    default: "text-signal-600 bg-signal-500/10",
    warning: "text-amber-600 bg-amber-500/10",
    danger: "text-red-600 bg-red-500/10",
    success: "text-emerald-600 bg-emerald-500/10"
  }[tone];

  return (
    <div className="rounded-xl border border-steel-100 bg-white p-4 shadow-panel">
      <div className="flex items-center justify-between">
        <span className="text-xs font-medium uppercase tracking-wide text-steel-500">{label}</span>
        <span className={cn("flex h-8 w-8 items-center justify-center rounded-lg", toneRing)}>{icon}</span>
      </div>
      <p className="mt-2 text-2xl font-bold text-ink-900">{value}</p>
      {hint && <p className="mt-1 text-xs text-steel-500">{hint}</p>}
    </div>
  );
}
