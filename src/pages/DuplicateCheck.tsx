import { useMemo, useState } from "react";
import { Copy, ScanSearch } from "lucide-react";
import { useApp } from "../store/AppStore";
import { findDuplicates, scoreDuplicateCandidate } from "../services/duplicateDetection";
import type { DuplicateResult, Material } from "../types";
import { Card, CardBody, CardHeader } from "../components/ui/Card";
import { Button, Field, Input, Select } from "../components/ui/controls";
import { EmptyState } from "../components/ui/misc";
import { DuplicateResultCard } from "../components/material/DuplicateResultCard";
import { ComparisonView } from "../components/material/ComparisonView";
import { Modal } from "../components/ui/Modal";
import { RiskBadge } from "../components/ui/Badge";

export function DuplicateCheck() {
  const { materials, nouns, modifiers } = useApp();

  // Ad-hoc check form
  const [description, setDescription] = useState("");
  const [nounName, setNounName] = useState("");
  const [modifierName, setModifierName] = useState("");
  const [manufacturer, setManufacturer] = useState("");
  const [model, setModel] = useState("");
  const [partNumber, setPartNumber] = useState("");
  const [results, setResults] = useState<DuplicateResult[] | null>(null);
  const [compare, setCompare] = useState<{ request: Partial<Material>; result: DuplicateResult; leftTitle: string } | null>(null);

  const adhocRequest = (): Partial<Material> => ({
    shortDescription: description || undefined,
    noun: nounName || undefined,
    modifier: modifierName || undefined,
    manufacturer: manufacturer || undefined,
    model: model || undefined,
    partNumber: partNumber || undefined,
    specifications: {}
  });

  const runCheck = () => {
    const request: Partial<Material> = {
      shortDescription: description,
      longDescription: description,
      noun: nounName || undefined,
      modifier: modifierName || undefined,
      manufacturer: manufacturer || undefined,
      model: model || undefined,
      partNumber: partNumber || undefined,
      specifications: {}
    };
    setResults(findDuplicates(request, materials, 10));
  };

  // Catalogue-wide duplicate pairs (top risks in existing data)
  const cataloguePairs = useMemo(() => {
    const flagged = materials
      .filter((m) => m.duplicateRisk >= 75)
      .slice(0, 12)
      .map((m) => {
        const best = materials
          .filter((o) => o.id !== m.id && o.nounId === m.nounId)
          .map((o) => scoreDuplicateCandidate(m, o))
          .sort((a, b) => b.score - a.score)[0];
        return best ? { material: m, best } : null;
      })
      .filter((p): p is NonNullable<typeof p> => Boolean(p))
      .sort((a, b) => b.best.score - a.best.score);
    return flagged;
  }, [materials]);

  const applicableModifierNames = useMemo(() => {
    const noun = nouns.find((n) => n.name === nounName);
    if (!noun) return modifiers.map((m) => m.name);
    return noun.modifierIds
      .map((id) => modifiers.find((m) => m.id === id)?.name)
      .filter((n): n is string => Boolean(n));
  }, [nounName, nouns, modifiers]);

  return (
    <div className="space-y-5">
      <Card>
        <CardHeader
          icon={<ScanSearch className="h-4 w-4" />}
          title="Ad-hoc Duplicate Check"
          subtitle="Score a prospective material against the entire catalogue using the weighted engine (Part No 40 · Mfr+Model 25 · Noun+Modifier 15 · Attributes 15 · Description 5)"
        />
        <CardBody className="space-y-4">
          <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
            <div className="md:col-span-3">
              <Field label="Description" help="Free-text description of the material being checked">
                <Input value={description} onChange={(e) => setDescription(e.target.value)} placeholder="BEARING, BALL, DEEP GROOVE, 25MM…" />
              </Field>
            </div>
            <Field label="Noun">
              <Select value={nounName} onChange={(e) => { setNounName(e.target.value); setModifierName(""); }}>
                <option value="">Any</option>
                {nouns.map((n) => (
                  <option key={n.id} value={n.name}>
                    {n.name}
                  </option>
                ))}
              </Select>
            </Field>
            <Field label="Modifier">
              <Select value={modifierName} onChange={(e) => setModifierName(e.target.value)}>
                <option value="">Any</option>
                {[...new Set(applicableModifierNames)].map((name) => (
                  <option key={name} value={name}>
                    {name}
                  </option>
                ))}
              </Select>
            </Field>
            <Field label="Manufacturer">
              <Input value={manufacturer} onChange={(e) => setManufacturer(e.target.value)} placeholder="e.g. SKF" />
            </Field>
            <Field label="Model">
              <Input value={model} onChange={(e) => setModel(e.target.value)} placeholder="e.g. 6205-2RS" />
            </Field>
            <Field label="Part Number">
              <Input value={partNumber} onChange={(e) => setPartNumber(e.target.value)} placeholder="e.g. PN-10238" />
            </Field>
          </div>
          <Button onClick={runCheck}>
            <Copy className="h-4 w-4" /> Run Duplicate Check
          </Button>
        </CardBody>
      </Card>

      {results !== null && (
        <Card>
          <CardHeader title="Check Results" subtitle={`${results.filter((r) => r.score >= 50).length} materials scored ≥ 50`} />
          <CardBody>
            {results.filter((r) => r.score > 0).length === 0 ? (
              <EmptyState title="No similarity detected" message="This appears to be a genuinely new material." />
            ) : (
              <div className="grid grid-cols-1 gap-3 lg:grid-cols-2">
                {results
                  .filter((r) => r.score > 0)
                  .map((r) => (
                    <DuplicateResultCard
                      key={r.material.id}
                      result={r}
                      onCompare={(result) => setCompare({ request: adhocRequest(), result, leftTitle: "Checked Material" })}
                    />
                  ))}
              </div>
            )}
          </CardBody>
        </Card>
      )}

      <Card>
        <CardHeader title="Catalogue Duplicate Watchlist" subtitle="Existing records with elevated duplicate risk and their closest match" />
        <div className="overflow-x-auto">
          <table className="w-full min-w-[760px] text-sm">
            <thead>
              <tr className="border-b border-steel-100 text-left text-[11px] uppercase tracking-wide text-steel-500">
                <th className="px-5 py-2.5 font-semibold">Material</th>
                <th className="px-5 py-2.5 font-semibold">Closest Match</th>
                <th className="px-5 py-2.5 font-semibold">Score</th>
                <th className="px-5 py-2.5 font-semibold">Risk</th>
                <th className="px-5 py-2.5 font-semibold" />
              </tr>
            </thead>
            <tbody>
              {cataloguePairs.map(({ material, best }) => (
                <tr key={material.id} className="border-b border-steel-50">
                  <td className="px-5 py-2.5">
                    <p className="font-mono text-xs font-semibold text-signal-600">{material.code}</p>
                    <p className="text-xs text-ink-900">{material.shortDescription}</p>
                  </td>
                  <td className="px-5 py-2.5">
                    <p className="font-mono text-xs font-semibold text-signal-600">{best.material.code}</p>
                    <p className="text-xs text-ink-900">{best.material.shortDescription}</p>
                  </td>
                  <td className="px-5 py-2.5 text-sm font-bold text-ink-900">{best.score}%</td>
                  <td className="px-5 py-2.5">
                    <RiskBadge risk={material.duplicateRisk} />
                  </td>
                  <td className="px-5 py-2.5 text-right">
                    <Button
                      variant="subtle"
                      onClick={() => setCompare({ request: material, result: best, leftTitle: material.code })}
                    >
                      Compare
                    </Button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>

      <Modal
        open={Boolean(compare)}
        onClose={() => setCompare(null)}
        title="Side-by-Side Comparison"
        subtitle={compare ? `${compare.result.score}% similarity — ${compare.result.classification}` : undefined}
        size="xl"
      >
        {compare && (
          <ComparisonView request={compare.request} existing={compare.result.material} leftTitle={compare.leftTitle} />
        )}
      </Modal>
    </div>
  );
}
