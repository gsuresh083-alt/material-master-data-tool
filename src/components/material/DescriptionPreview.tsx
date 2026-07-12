import { Sparkles } from "lucide-react";
import { ProgressBar } from "../ui/charts";

export function DescriptionPreview({
  shortDescription,
  longDescription,
  completeness,
  duplicateRisk
}: {
  shortDescription: string;
  longDescription: string;
  completeness: number;
  duplicateRisk?: number;
}) {
  return (
    <div className="rounded-xl border border-signal-600/20 bg-signal-500/5 p-4">
      <div className="mb-3 flex items-center gap-2 text-signal-600">
        <Sparkles className="h-4 w-4" />
        <span className="text-xs font-semibold uppercase tracking-wide">Live Standardized Description</span>
      </div>

      <div className="space-y-3">
        <div>
          <p className="text-[10px] font-semibold uppercase tracking-wide text-steel-500">Short Description</p>
          <p className="mt-1 rounded-lg bg-white px-3 py-2 font-mono text-sm font-semibold text-ink-900 ring-1 ring-steel-100">
            {shortDescription || <span className="text-steel-500">Awaiting specifications…</span>}
          </p>
        </div>
        <div>
          <p className="text-[10px] font-semibold uppercase tracking-wide text-steel-500">Long Description</p>
          <p className="mt-1 rounded-lg bg-white px-3 py-2 font-mono text-xs leading-relaxed text-ink-800 ring-1 ring-steel-100">
            {longDescription || <span className="text-steel-500">Awaiting specifications…</span>}
          </p>
        </div>
      </div>

      <div className="mt-3 grid grid-cols-2 gap-3">
        <div>
          <div className="flex items-center justify-between text-[11px]">
            <span className="text-steel-500">Completeness</span>
            <span className="font-semibold text-ink-900">{completeness}%</span>
          </div>
          <ProgressBar value={completeness} tone={completeness >= 80 ? "signal" : completeness >= 60 ? "amber" : "red"} className="mt-1" />
        </div>
        {duplicateRisk !== undefined && (
          <div>
            <div className="flex items-center justify-between text-[11px]">
              <span className="text-steel-500">Duplicate Risk</span>
              <span className="font-semibold text-ink-900">{duplicateRisk}%</span>
            </div>
            <ProgressBar value={duplicateRisk} tone={duplicateRisk >= 75 ? "red" : duplicateRisk >= 50 ? "amber" : "signal"} className="mt-1" />
          </div>
        )}
      </div>
    </div>
  );
}
