import type { DuplicateResult } from "../../types";
import { ClassificationBadge } from "../ui/Badge";
import { Button } from "../ui/controls";
import { cn } from "../../utils/cn";

const rows: { key: keyof DuplicateResult["breakdown"]; label: string; max: number }[] = [
  { key: "partNumber", label: "Exact Part Number", max: 40 },
  { key: "manufacturerModel", label: "Manufacturer + Model", max: 25 },
  { key: "nounModifier", label: "Noun + Modifier", max: 15 },
  { key: "attributes", label: "Technical Attributes", max: 15 },
  { key: "description", label: "Description Similarity", max: 5 }
];

export function DuplicateResultCard({
  result,
  onCompare
}: {
  result: DuplicateResult;
  onCompare?: (result: DuplicateResult) => void;
}) {
  const scoreColor =
    result.score >= 90 ? "text-red-600" : result.score >= 75 ? "text-amber-600" : result.score >= 50 ? "text-sky-600" : "text-emerald-600";

  return (
    <div className="rounded-xl border border-steel-100 bg-white p-4">
      <div className="flex items-start justify-between gap-4">
        <div className="min-w-0">
          <p className="font-mono text-xs font-semibold text-signal-600">{result.material.code}</p>
          <p className="truncate text-sm font-semibold text-ink-900">{result.material.shortDescription}</p>
          <p className="mt-0.5 text-xs text-steel-500">
            {result.material.manufacturer || "—"} · {result.material.model || "—"} · {result.material.partNumber || "no part no"}
          </p>
        </div>
        <div className="text-right">
          <p className={cn("text-2xl font-bold", scoreColor)}>{result.score}%</p>
          <ClassificationBadge classification={result.classification} />
        </div>
      </div>

      <div className="mt-3 space-y-1.5 border-t border-steel-50 pt-3">
        {rows.map((row) => {
          const val = result.breakdown[row.key];
          return (
            <div key={row.key} className="flex items-center gap-2 text-xs">
              <span className="w-40 shrink-0 text-steel-500">{row.label}</span>
              <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-steel-100">
                <div className="h-full rounded-full bg-signal-600" style={{ width: `${(val / row.max) * 100}%` }} />
              </div>
              <span className="w-12 shrink-0 text-right font-semibold text-ink-900">
                {val}/{row.max}
              </span>
            </div>
          );
        })}
      </div>

      {onCompare && (
        <div className="mt-3 flex justify-end">
          <Button variant="subtle" onClick={() => onCompare(result)}>
            Compare side-by-side
          </Button>
        </div>
      )}
    </div>
  );
}
