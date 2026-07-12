import { useMemo, useState } from "react";
import { SearchX } from "lucide-react";
import { useApp } from "../store/AppStore";
import { descriptionSimilarity } from "../services/standardizationEngine";
import { Card, CardBody, CardHeader } from "../components/ui/Card";
import { SearchInput, EmptyState } from "../components/ui/misc";
import { Select } from "../components/ui/controls";
import { Badge, StatusBadge } from "../components/ui/Badge";
import { MaterialDetailModal } from "../components/material/MaterialDetailModal";
import type { Material } from "../types";
import { cn } from "../utils/cn";

export function MaterialSearch() {
  const { materials, nouns } = useApp();
  const [query, setQuery] = useState("");
  const [nounFilter, setNounFilter] = useState("");
  const [selected, setSelected] = useState<Material | null>(null);

  const results = useMemo(() => {
    if (!query.trim() && !nounFilter) return [];
    return materials
      .map((m) => {
        const haystack = `${m.code} ${m.shortDescription} ${m.longDescription} ${m.noun} ${m.modifier} ${m.manufacturer} ${m.model} ${m.partNumber}`;
        const q = query.trim().toUpperCase();
        let score = 0;
        if (q) {
          if (haystack.toUpperCase().includes(q)) score = 92;
          else score = descriptionSimilarity(query, `${m.shortDescription} ${m.manufacturer} ${m.model}`);
        } else {
          score = 50;
        }
        return { material: m, score };
      })
      .filter((r) => (nounFilter ? r.material.nounId === nounFilter : true))
      .filter((r) => r.score >= 20)
      .sort((a, b) => b.score - a.score)
      .slice(0, 30);
  }, [materials, query, nounFilter]);

  const band = (score: number) =>
    score >= 90
      ? { label: "Possible Duplicate", tone: "danger" as const }
      : score >= 75
        ? { label: "High Similarity", tone: "warning" as const }
        : score >= 50
          ? { label: "Similar Material", tone: "info" as const }
          : { label: "Weak Match", tone: "neutral" as const };

  return (
    <div className="space-y-5">
      <Card>
        <CardHeader title="Search the Material Catalogue" subtitle="Keywords, noun, manufacturer, model, part number, or description similarity" />
        <CardBody className="flex flex-col gap-3 sm:flex-row">
          <SearchInput className="flex-1" value={query} onChange={setQuery} placeholder="e.g. BEARING SKF 6205 2RS…" />
          <Select className="sm:w-56" value={nounFilter} onChange={(e) => setNounFilter(e.target.value)}>
            <option value="">All nouns</option>
            {nouns.map((n) => (
              <option key={n.id} value={n.id}>
                {n.name}
              </option>
            ))}
          </Select>
        </CardBody>
      </Card>

      {results.length === 0 ? (
        <Card>
          <EmptyState
            icon={<SearchX className="h-8 w-8" />}
            title={query || nounFilter ? "No matching materials" : "Start typing to search"}
            message="Try broader keywords, or search by manufacturer or part number."
          />
        </Card>
      ) : (
        <div className="grid grid-cols-1 gap-3 lg:grid-cols-2">
          {results.map(({ material, score }) => {
            const b = band(score);
            return (
              <button
                key={material.id}
                onClick={() => setSelected(material)}
                className="rounded-xl border border-steel-100 bg-white p-4 text-left shadow-panel transition hover:border-signal-500/40"
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="min-w-0">
                    <p className="font-mono text-xs font-semibold text-signal-600">{material.code}</p>
                    <p className="truncate text-sm font-semibold text-ink-900">{material.shortDescription}</p>
                    <p className="mt-0.5 truncate text-xs text-steel-500">
                      {material.categoryPath.join(" › ")} · {material.plant}
                    </p>
                  </div>
                  <div className="shrink-0 text-right">
                    <p
                      className={cn(
                        "text-xl font-bold",
                        score >= 90 ? "text-red-600" : score >= 75 ? "text-amber-600" : score >= 50 ? "text-sky-600" : "text-steel-500"
                      )}
                    >
                      {score}%
                    </p>
                    <Badge tone={b.tone}>{b.label}</Badge>
                  </div>
                </div>
                <div className="mt-2 flex flex-wrap items-center gap-1.5">
                  <Badge>{material.noun}</Badge>
                  <Badge>{material.modifier}</Badge>
                  {material.manufacturer && <Badge tone="info">{material.manufacturer}</Badge>}
                  <StatusBadge status={material.status} />
                </div>
              </button>
            );
          })}
        </div>
      )}

      <MaterialDetailModal material={selected} onClose={() => setSelected(null)} />
    </div>
  );
}
