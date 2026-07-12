import type { Material } from "../../types";
import { cn } from "../../utils/cn";

interface ComparisonRow {
  label: string;
  left: string;
  right: string;
}

/** Compares a new material request against an existing catalogue record. */
export function ComparisonView({
  request,
  existing,
  leftTitle = "New Material Request",
  rightTitle = "Existing Material"
}: {
  request: Partial<Material>;
  existing: Material;
  leftTitle?: string;
  rightTitle?: string;
}) {
  const specKeys = [...new Set([...Object.keys(request.specifications ?? {}), ...Object.keys(existing.specifications)])];

  const rows: ComparisonRow[] = [
    { label: "Material Code", left: request.code ?? "— (new)", right: existing.code },
    { label: "Short Description", left: request.shortDescription ?? "", right: existing.shortDescription },
    { label: "Category", left: (request.categoryPath ?? []).join(" › "), right: existing.categoryPath.join(" › ") },
    { label: "Noun", left: request.noun ?? "", right: existing.noun },
    { label: "Modifier", left: request.modifier ?? "", right: existing.modifier },
    { label: "Manufacturer", left: request.manufacturer ?? "", right: existing.manufacturer ?? "" },
    { label: "Model", left: request.model ?? "", right: existing.model ?? "" },
    { label: "Part Number", left: request.partNumber ?? "", right: existing.partNumber ?? "" },
    ...specKeys.map((key) => ({
      label: key.replace(/([A-Z])/g, " $1").replace(/^./, (c) => c.toUpperCase()),
      left: String(request.specifications?.[key] ?? ""),
      right: String(existing.specifications[key] ?? "")
    }))
  ];

  const cellTone = (row: ComparisonRow) => {
    if (!row.left && !row.right) return "";
    if (!row.left || !row.right) return "missing";
    return row.left.trim().toUpperCase() === row.right.trim().toUpperCase() ? "match" : "diff";
  };

  return (
    <div className="overflow-hidden rounded-xl border border-steel-100">
      <table className="w-full text-sm">
        <thead>
          <tr className="bg-steel-50 text-left text-[11px] uppercase tracking-wide text-steel-500">
            <th className="w-40 px-4 py-2.5 font-semibold">Field</th>
            <th className="px-4 py-2.5 font-semibold text-ink-900">{leftTitle}</th>
            <th className="px-4 py-2.5 font-semibold text-ink-900">{rightTitle}</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => {
            const tone = cellTone(row);
            return (
              <tr key={row.label} className="border-t border-steel-50">
                <td className="px-4 py-2 text-xs font-medium text-steel-500">{row.label}</td>
                <td
                  className={cn(
                    "px-4 py-2 text-xs text-ink-900",
                    tone === "diff" && "bg-amber-50",
                    tone === "missing" && !row.left && "bg-red-50 text-red-400",
                    tone === "match" && "bg-emerald-50"
                  )}
                >
                  {row.left || "—"}
                </td>
                <td
                  className={cn(
                    "px-4 py-2 text-xs text-ink-900",
                    tone === "diff" && "bg-amber-50",
                    tone === "missing" && !row.right && "bg-red-50 text-red-400",
                    tone === "match" && "bg-emerald-50"
                  )}
                >
                  {row.right || "—"}
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
      <div className="flex flex-wrap gap-4 border-t border-steel-100 bg-white px-4 py-2 text-[11px] text-steel-500">
        <span className="flex items-center gap-1.5">
          <span className="h-3 w-3 rounded-sm bg-emerald-100 ring-1 ring-emerald-200" /> Matching
        </span>
        <span className="flex items-center gap-1.5">
          <span className="h-3 w-3 rounded-sm bg-amber-100 ring-1 ring-amber-200" /> Different
        </span>
        <span className="flex items-center gap-1.5">
          <span className="h-3 w-3 rounded-sm bg-red-100 ring-1 ring-red-200" /> Missing
        </span>
      </div>
    </div>
  );
}
