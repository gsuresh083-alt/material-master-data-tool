import type { ReactNode } from "react";
import { cn } from "../../utils/cn";
import type { DuplicateClassification, RecordStatus } from "../../types";

type Tone = "neutral" | "success" | "warning" | "danger" | "info";

const toneClasses: Record<Tone, string> = {
  neutral: "bg-steel-100 text-ink-800",
  success: "bg-emerald-50 text-emerald-700 ring-1 ring-emerald-200",
  warning: "bg-amber-50 text-amber-700 ring-1 ring-amber-200",
  danger: "bg-red-50 text-red-700 ring-1 ring-red-200",
  info: "bg-sky-50 text-sky-700 ring-1 ring-sky-200"
};

export function Badge({ tone = "neutral", children, className }: { tone?: Tone; children: ReactNode; className?: string }) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[11px] font-semibold uppercase tracking-wide",
        toneClasses[tone],
        className
      )}
    >
      {children}
    </span>
  );
}

const statusTone: Record<RecordStatus, Tone> = {
  Active: "success",
  Draft: "info",
  Submitted: "warning",
  Rejected: "danger",
  Inactive: "neutral",
  Blocked: "danger"
};

export function StatusBadge({ status }: { status: RecordStatus }) {
  return <Badge tone={statusTone[status]}>{status}</Badge>;
}

export function RiskBadge({ risk }: { risk: number }) {
  const tone: Tone = risk >= 90 ? "danger" : risk >= 75 ? "warning" : risk >= 50 ? "info" : "success";
  const label = risk >= 90 ? "High" : risk >= 75 ? "Elevated" : risk >= 50 ? "Moderate" : "Low";
  return (
    <Badge tone={tone}>
      {label} · {risk}%
    </Badge>
  );
}

const classificationTone: Record<DuplicateClassification, Tone> = {
  "Probable Duplicate": "danger",
  "High Similarity": "warning",
  "Possible Similar Material": "info",
  "Low Similarity": "success"
};

export function ClassificationBadge({ classification }: { classification: DuplicateClassification }) {
  return <Badge tone={classificationTone[classification]}>{classification}</Badge>;
}
