import { useEffect, useMemo, useState } from "react";
import { Boxes, ChevronLeft, ChevronRight, ArrowUpDown, Columns3, Download } from "lucide-react";
import { useApp } from "../store/AppStore";
import type { Material, RecordStatus } from "../types";
import { Card, CardHeader } from "../components/ui/Card";
import { Button, Select } from "../components/ui/controls";
import { SearchInput, EmptyState } from "../components/ui/misc";
import { StatusBadge, RiskBadge } from "../components/ui/Badge";
import { MaterialDetailModal } from "../components/material/MaterialDetailModal";
import { cn } from "../utils/cn";

type ColumnKey =
  | "code"
  | "shortDescription"
  | "category"
  | "noun"
  | "modifier"
  | "manufacturer"
  | "model"
  | "partNumber"
  | "completenessScore"
  | "duplicateRisk"
  | "status";

const ALL_COLUMNS: { key: ColumnKey; label: string }[] = [
  { key: "code", label: "Material Code" },
  { key: "shortDescription", label: "Short Description" },
  { key: "category", label: "Category" },
  { key: "noun", label: "Noun" },
  { key: "modifier", label: "Modifier" },
  { key: "manufacturer", label: "Manufacturer" },
  { key: "model", label: "Model" },
  { key: "partNumber", label: "Part Number" },
  { key: "completenessScore", label: "Completeness" },
  { key: "duplicateRisk", label: "Duplicate Risk" },
  { key: "status", label: "Status" }
];

const PAGE_SIZE = 12;

export function MaterialCatalogue() {
  const { materials, nouns, categories, routeParams } = useApp();
  const [query, setQuery] = useState("");
  const [nounFilter, setNounFilter] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("");
  const [statusFilter, setStatusFilter] = useState("");
  const [riskFilter, setRiskFilter] = useState("");
  const [sortKey, setSortKey] = useState<ColumnKey>("code");
  const [sortAsc, setSortAsc] = useState(true);
  const [page, setPage] = useState(0);
  const [visible, setVisible] = useState<Set<ColumnKey>>(new Set(ALL_COLUMNS.map((c) => c.key)));
  const [showColumns, setShowColumns] = useState(false);
  const [selected, setSelected] = useState<Material | null>(null);

  // Deep link from dashboard / wizard
  useEffect(() => {
    const id = routeParams.materialId as string | undefined;
    if (id) {
      const m = materials.find((x) => x.id === id);
      if (m) setSelected(m);
    }
  }, [routeParams, materials]);

  const rows = useMemo(() => {
    const q = query.trim().toUpperCase();
    let list = materials.filter((m) => {
      if (q) {
        const haystack = `${m.code} ${m.shortDescription} ${m.longDescription} ${m.noun} ${m.modifier} ${m.manufacturer} ${m.model} ${m.partNumber}`.toUpperCase();
        if (!haystack.includes(q)) return false;
      }
      if (nounFilter && m.nounId !== nounFilter) return false;
      if (categoryFilter && m.categoryPath[0] !== categoryFilter) return false;
      if (statusFilter && m.status !== statusFilter) return false;
      if (riskFilter === "high" && m.duplicateRisk < 75) return false;
      if (riskFilter === "medium" && (m.duplicateRisk < 50 || m.duplicateRisk >= 75)) return false;
      if (riskFilter === "low" && m.duplicateRisk >= 50) return false;
      return true;
    });

    list = [...list].sort((a, b) => {
      const get = (m: Material): string | number => {
        if (sortKey === "category") return m.categoryPath.join("/");
        return (m[sortKey as keyof Material] as string | number) ?? "";
      };
      const av = get(a);
      const bv = get(b);
      const cmp = typeof av === "number" && typeof bv === "number" ? av - bv : String(av).localeCompare(String(bv));
      return sortAsc ? cmp : -cmp;
    });
    return list;
  }, [materials, query, nounFilter, categoryFilter, statusFilter, riskFilter, sortKey, sortAsc]);

  const pageCount = Math.max(1, Math.ceil(rows.length / PAGE_SIZE));
  const pageRows = rows.slice(page * PAGE_SIZE, (page + 1) * PAGE_SIZE);

  useEffect(() => setPage(0), [query, nounFilter, categoryFilter, statusFilter, riskFilter]);

  const toggleSort = (key: ColumnKey) => {
    if (sortKey === key) setSortAsc((v) => !v);
    else {
      setSortKey(key);
      setSortAsc(true);
    }
  };

  const rootCategories = [...new Set(categories.filter((c) => !c.parentId).map((c) => c.name))];

  const exportCsv = () => {
    const cols = ALL_COLUMNS.filter((c) => visible.has(c.key));
    const header = cols.map((c) => c.label).join(",");
    const lines = rows.map((m) =>
      cols
        .map((c) => {
          const v = c.key === "category" ? m.categoryPath.join(" > ") : String(m[c.key as keyof Material] ?? "");
          return `"${v.replace(/"/g, '""')}"`;
        })
        .join(",")
    );
    const blob = new Blob([[header, ...lines].join("\n")], { type: "text/csv" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "material-catalogue.csv";
    a.click();
    URL.revokeObjectURL(url);
  };

  const cell = (m: Material, key: ColumnKey) => {
    switch (key) {
      case "code":
        return <span className="font-mono text-xs font-semibold text-signal-600">{m.code}</span>;
      case "shortDescription":
        return <span className="text-ink-900">{m.shortDescription}</span>;
      case "category":
        return <span className="text-xs text-steel-500">{m.categoryPath[0]}</span>;
      case "completenessScore":
        return (
          <span className={cn("text-xs font-bold", m.completenessScore >= 80 ? "text-emerald-600" : m.completenessScore >= 60 ? "text-amber-600" : "text-red-600")}>
            {m.completenessScore}%
          </span>
        );
      case "duplicateRisk":
        return <RiskBadge risk={m.duplicateRisk} />;
      case "status":
        return <StatusBadge status={m.status} />;
      default:
        return <span className="text-xs text-steel-500">{String(m[key] ?? "—") || "—"}</span>;
    }
  };

  return (
    <div className="space-y-5">
      <Card>
        <CardHeader
          icon={<Boxes className="h-4 w-4" />}
          title="Material Catalogue"
          subtitle={`${rows.length} of ${materials.length} materials`}
          action={
            <div className="flex gap-2">
              <div className="relative">
                <Button variant="subtle" onClick={() => setShowColumns((v) => !v)}>
                  <Columns3 className="h-4 w-4" /> Columns
                </Button>
                {showColumns && (
                  <div className="absolute right-0 top-full z-40 mt-1 w-52 rounded-xl border border-steel-100 bg-white p-2 shadow-panel">
                    {ALL_COLUMNS.map((c) => (
                      <label key={c.key} className="flex cursor-pointer items-center gap-2 rounded-lg px-2 py-1.5 text-xs text-ink-900 hover:bg-steel-50">
                        <input
                          type="checkbox"
                          checked={visible.has(c.key)}
                          onChange={(e) => {
                            const next = new Set(visible);
                            if (e.target.checked) next.add(c.key);
                            else next.delete(c.key);
                            setVisible(next);
                          }}
                          className="h-3.5 w-3.5 accent-signal-600"
                        />
                        {c.label}
                      </label>
                    ))}
                  </div>
                )}
              </div>
              <Button variant="subtle" onClick={exportCsv}>
                <Download className="h-4 w-4" /> CSV
              </Button>
            </div>
          }
        />
        <div className="grid grid-cols-1 gap-3 border-b border-steel-100 px-5 py-3 md:grid-cols-5">
          <SearchInput value={query} onChange={setQuery} placeholder="Global search…" className="md:col-span-2" />
          <Select value={nounFilter} onChange={(e) => setNounFilter(e.target.value)}>
            <option value="">All nouns</option>
            {nouns.map((n) => (
              <option key={n.id} value={n.id}>
                {n.name}
              </option>
            ))}
          </Select>
          <Select value={categoryFilter} onChange={(e) => setCategoryFilter(e.target.value)}>
            <option value="">All categories</option>
            {rootCategories.map((c) => (
              <option key={c}>{c}</option>
            ))}
          </Select>
          <div className="flex gap-2">
            <Select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)}>
              <option value="">All status</option>
              {(["Active", "Draft", "Submitted", "Rejected", "Inactive", "Blocked"] as RecordStatus[]).map((s) => (
                <option key={s}>{s}</option>
              ))}
            </Select>
            <Select value={riskFilter} onChange={(e) => setRiskFilter(e.target.value)}>
              <option value="">All risk</option>
              <option value="high">High (≥75)</option>
              <option value="medium">Medium (50–74)</option>
              <option value="low">Low (&lt;50)</option>
            </Select>
          </div>
        </div>

        {pageRows.length === 0 ? (
          <EmptyState title="No materials match the filters" message="Adjust the search or clear filters." />
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[1080px] text-sm">
              <thead>
                <tr className="border-b border-steel-100 text-left text-[11px] uppercase tracking-wide text-steel-500">
                  {ALL_COLUMNS.filter((c) => visible.has(c.key)).map((c) => (
                    <th key={c.key} className="px-4 py-2.5 font-semibold">
                      <button onClick={() => toggleSort(c.key)} className="flex items-center gap-1 hover:text-ink-900">
                        {c.label}
                        <ArrowUpDown className={cn("h-3 w-3", sortKey === c.key ? "text-signal-600" : "opacity-40")} />
                      </button>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {pageRows.map((m) => (
                  <tr key={m.id} onClick={() => setSelected(m)} className="cursor-pointer border-b border-steel-50 hover:bg-steel-50">
                    {ALL_COLUMNS.filter((c) => visible.has(c.key)).map((c) => (
                      <td key={c.key} className="px-4 py-2.5">
                        {cell(m, c.key)}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        <div className="flex items-center justify-between border-t border-steel-100 px-5 py-3">
          <p className="text-xs text-steel-500">
            Page {page + 1} of {pageCount} · {rows.length} records
          </p>
          <div className="flex gap-1">
            <Button variant="ghost" disabled={page === 0} onClick={() => setPage((p) => p - 1)}>
              <ChevronLeft className="h-4 w-4" /> Prev
            </Button>
            <Button variant="ghost" disabled={page >= pageCount - 1} onClick={() => setPage((p) => p + 1)}>
              Next <ChevronRight className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </Card>

      <MaterialDetailModal material={selected} onClose={() => setSelected(null)} />
    </div>
  );
}
