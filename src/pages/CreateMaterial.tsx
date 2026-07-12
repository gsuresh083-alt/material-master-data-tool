import { useMemo, useState } from "react";
import {
  Wand2,
  ArrowLeft,
  ArrowRight,
  SearchCheck,
  FolderTree,
  Tag,
  SlidersHorizontal,
  ClipboardList,
  ShieldCheck,
  CheckCircle2,
  RotateCcw
} from "lucide-react";
import type { DuplicateResult, Material, MaterialSpecification, ParsedMaterialInput } from "../types";
import { useApp } from "../store/AppStore";
import { parseRawDescription } from "../services/parser";
import { findDuplicates } from "../services/duplicateDetection";
import {
  calculateCompleteness,
  generateLongDescription,
  generateShortDescription,
  getMissingMandatoryAttributes,
  resolveTemplate
} from "../services/descriptionEngine";
import { Card, CardBody, CardHeader } from "../components/ui/Card";
import { ProgressSteps } from "../components/ui/ProgressSteps";
import { Button, Field, Textarea, Input } from "../components/ui/controls";
import { SearchInput, EmptyState, KeyValue } from "../components/ui/misc";
import { Badge, ClassificationBadge } from "../components/ui/Badge";
import { AttributeInput } from "../components/material/AttributeInput";
import { DescriptionPreview } from "../components/material/DescriptionPreview";
import { DuplicateResultCard } from "../components/material/DuplicateResultCard";
import { ComparisonView } from "../components/material/ComparisonView";
import { Modal } from "../components/ui/Modal";
import { cn } from "../utils/cn";

const STEPS = ["Raw Input", "Search Existing", "Category", "Noun", "Modifier", "Specifications", "Review & Submit"];

export function CreateMaterial() {
  const app = useApp();
  const { materials, nouns, modifiers, templates, categories, settings, navigate, createMaterial, pushToast } = app;

  const [step, setStep] = useState(0);
  const [raw, setRaw] = useState("");
  const [parsed, setParsed] = useState<ParsedMaterialInput | null>(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [categoryId, setCategoryId] = useState<string | null>(null);
  const [nounId, setNounId] = useState<string | null>(null);
  const [modifierId, setModifierId] = useState<string | null>(null);
  const [specs, setSpecs] = useState<MaterialSpecification>({});
  const [showValidation, setShowValidation] = useState(false);
  const [nounFilter, setNounFilter] = useState("");
  const [compareWith, setCompareWith] = useState<DuplicateResult | null>(null);
  const [created, setCreated] = useState<Material | null>(null);

  const noun = nouns.find((n) => n.id === nounId);
  const modifier = modifiers.find((m) => m.id === modifierId);
  const template = resolveTemplate(noun, modifierId ?? undefined, templates);
  const category = categories.find((c) => c.id === categoryId);

  const shortDescription = useMemo(
    () => generateShortDescription(noun, modifier, template, specs, settings),
    [noun, modifier, template, specs, settings]
  );
  const longDescription = useMemo(
    () => generateLongDescription(noun, modifier, template, specs, settings),
    [noun, modifier, template, specs, settings]
  );
  const completeness = useMemo(() => calculateCompleteness(template, specs), [template, specs]);
  const missingMandatory = template ? getMissingMandatoryAttributes(template, specs) : [];

  const draft: Partial<Material> = useMemo(
    () => ({
      noun: noun?.name,
      modifier: modifier?.name,
      manufacturer: specs.manufacturer ? String(specs.manufacturer) : undefined,
      model: specs.model ? String(specs.model) : undefined,
      partNumber: specs.partNumber ? String(specs.partNumber) : undefined,
      specifications: specs,
      shortDescription,
      longDescription,
      categoryPath: category?.path
    }),
    [noun, modifier, specs, shortDescription, longDescription, category]
  );

  const duplicates = useMemo(() => {
    if (!noun) return [];
    return findDuplicates(draft, materials, 5);
  }, [draft, materials, noun]);

  const topDuplicateScore = duplicates[0]?.score ?? 0;

  // ---- Step 1: analyze ----
  const analyze = () => {
    if (!raw.trim()) {
      pushToast({ title: "Enter a raw description first", tone: "warning" });
      return;
    }
    const result = parseRawDescription(raw, nouns, modifiers);
    setParsed(result);
    setSearchTerm(raw);

    // Pre-select what the parser identified.
    const foundNoun = nouns.find((n) => n.name === result.noun);
    if (foundNoun) {
      setNounId(foundNoun.id);
      setCategoryId(foundNoun.categoryId);
      const foundModifier = foundNoun.modifierIds
        .map((id) => modifiers.find((m) => m.id === id))
        .find((m) => m?.name === result.modifier);
      if (foundModifier) setModifierId(foundModifier.id);
      // Seed specs the parser recognised.
      const seeded: MaterialSpecification = {};
      if (result.manufacturer) seeded.manufacturer = result.manufacturer;
      if (result.model) seeded.model = result.model;
      if (result.partNumber) seeded.partNumber = result.partNumber;
      setSpecs((prev) => ({ ...seeded, ...prev }));
    }
    pushToast({
      title: "Description analyzed",
      body: foundNoun ? `Identified noun ${foundNoun.name}${result.modifier ? ` and modifier ${result.modifier}` : ""}.` : "No known noun matched — select manually in Step 4.",
      tone: foundNoun ? "success" : "info"
    });
  };

  // ---- Step 2: search existing ----
  const searchResults = useMemo(() => {
    if (!searchTerm.trim()) return [];
    return findDuplicates({ shortDescription: searchTerm, longDescription: searchTerm, ...draft }, materials, 8).filter(
      (r) => r.score > 5
    );
  }, [searchTerm, materials, draft]);

  // ---- Step navigation guards ----
  const canNext = () => {
    switch (step) {
      case 2:
        return Boolean(categoryId);
      case 3:
        return Boolean(nounId);
      case 4:
        return Boolean(modifierId);
      case 5:
        return true; // validation happens on submit attempt
      default:
        return true;
    }
  };

  const goNext = () => {
    if (step === 5 && missingMandatory.length > 0) {
      setShowValidation(true);
      pushToast({
        title: "Mandatory attributes missing",
        body: missingMandatory.map((a) => a.label).join(", "),
        tone: "danger"
      });
      return;
    }
    setStep((s) => Math.min(STEPS.length - 1, s + 1));
  };

  const submit = () => {
    if (!noun || !modifier || !category || !template) return;
    if (missingMandatory.length > 0) {
      setShowValidation(true);
      setStep(5);
      pushToast({ title: "Cannot submit — mandatory attributes missing", tone: "danger" });
      return;
    }
    const material = createMaterial({
      rawDescription: raw,
      shortDescription,
      longDescription,
      categoryId: category.id,
      categoryPath: category.path,
      nounId: noun.id,
      noun: noun.name,
      modifierId: modifier.id,
      modifier: modifier.name,
      manufacturer: specs.manufacturer ? String(specs.manufacturer) : "",
      model: specs.model ? String(specs.model) : "",
      partNumber: specs.partNumber ? String(specs.partNumber) : "",
      specifications: specs,
      plant: "Central Store",
      industry: "General Industrial Procurement",
      completenessScore: completeness,
      duplicateRisk: topDuplicateScore,
      status: "Active"
    });
    setCreated(material);
    pushToast({ title: `Material ${material.code} created`, body: material.shortDescription, tone: "success" });
  };

  const exportRecord = (material: Material) => {
    const blob = new Blob([JSON.stringify(material, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${material.code}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const reset = () => {
    setStep(0);
    setRaw("");
    setParsed(null);
    setSearchTerm("");
    setCategoryId(null);
    setNounId(null);
    setModifierId(null);
    setSpecs({});
    setShowValidation(false);
    setCreated(null);
  };

  // ---------- created success screen ----------
  if (created) {
    return (
      <div className="mx-auto max-w-2xl">
        <Card>
          <CardBody className="py-10 text-center">
            <CheckCircle2 className="mx-auto h-14 w-14 text-signal-600" />
            <h2 className="mt-4 text-xl font-bold text-ink-900">
              {created.status === "Submitted" ? "Submitted for Approval" : "Material Created"}
            </h2>
            {created.status === "Submitted" && (
              <p className="mt-1 text-xs text-steel-500">A reviewer will approve or reject this request — track it under Approvals.</p>
            )}
            <p className="mt-1 font-mono text-lg font-semibold text-signal-600">{created.code}</p>
            <p className="mx-auto mt-3 max-w-md rounded-lg bg-steel-50 px-4 py-2 font-mono text-sm text-ink-900">
              {created.shortDescription}
            </p>
            <div className="mt-6 flex flex-wrap justify-center gap-2">
              <Button onClick={() => exportRecord(created)}>Export JSON</Button>
              <Button variant="subtle" onClick={() => navigate("catalogue", { materialId: created.id })}>
                View in Catalogue
              </Button>
              <Button variant="ghost" onClick={reset}>
                <RotateCcw className="h-4 w-4" /> Create Another
              </Button>
            </div>
          </CardBody>
        </Card>
      </div>
    );
  }

  // ---------- category tree helpers ----------
  const roots = categories.filter((c) => !c.parentId);
  const childrenOf = (id: string) => categories.filter((c) => c.parentId === id);

  const renderCategory = (id: string, depth: number) => {
    const cat = categories.find((c) => c.id === id);
    if (!cat) return null;
    const kids = childrenOf(id);
    const selected = categoryId === id;
    return (
      <div key={id}>
        <button
          onClick={() => setCategoryId(id)}
          className={cn(
            "mb-1 flex w-full items-center gap-2 rounded-lg px-3 py-1.5 text-left text-sm transition",
            selected ? "bg-signal-600 font-semibold text-white" : "text-ink-800 hover:bg-steel-100"
          )}
          style={{ marginLeft: depth * 16 }}
        >
          <FolderTree className={cn("h-3.5 w-3.5 shrink-0", selected ? "text-white" : "text-steel-500")} />
          {cat.name}
        </button>
        {kids.map((k) => renderCategory(k.id, depth + 1))}
      </div>
    );
  };

  const applicableModifiers = noun
    ? noun.modifierIds.map((id) => modifiers.find((m) => m.id === id)).filter((m): m is NonNullable<typeof m> => Boolean(m))
    : [];

  const filteredNouns = nouns.filter(
    (n) =>
      n.status === "Active" &&
      (n.name.toLowerCase().includes(nounFilter.toLowerCase()) || n.definition.toLowerCase().includes(nounFilter.toLowerCase()))
  );

  return (
    <div className="space-y-5">
      <Card>
        <CardBody>
          <ProgressSteps steps={STEPS} current={step} onStepClick={setStep} />
        </CardBody>
      </Card>

      <div className="grid grid-cols-1 gap-5 xl:grid-cols-3">
        <div className="space-y-5 xl:col-span-2">
          {/* STEP 1 — RAW INPUT */}
          {step === 0 && (
            <Card>
              <CardHeader
                icon={<Wand2 className="h-4 w-4" />}
                title="Step 1 — Raw Material Input"
                subtitle="Paste the description exactly as received from the plant or purchase requisition"
              />
              <CardBody className="space-y-4">
                <Field label="Raw Description" required help='Example: "BEARING SKF 6205 2RS DEEP GROOVE BALL BEARING"'>
                  <Textarea
                    rows={3}
                    value={raw}
                    onChange={(e) => setRaw(e.target.value)}
                    placeholder="BEARING SKF 6205 2RS DEEP GROOVE BALL BEARING"
                  />
                </Field>
                <Button onClick={analyze}>
                  <Wand2 className="h-4 w-4" /> Analyze Description
                </Button>

                {parsed && (
                  <div className="rounded-xl border border-steel-100 bg-steel-50 p-4">
                    <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-steel-500">System identified</p>
                    <div className="grid grid-cols-2 gap-x-6 md:grid-cols-3">
                      <KeyValue label="Noun" value={parsed.noun} />
                      <KeyValue label="Modifier" value={parsed.modifier} />
                      <KeyValue label="Manufacturer" value={parsed.manufacturer} />
                      <KeyValue label="Model" value={parsed.model} />
                      <KeyValue label="Part Number" value={parsed.partNumber} />
                      <KeyValue label="Size" value={parsed.size} />
                      <KeyValue label="Material" value={parsed.material} />
                      <KeyValue label="Standard" value={parsed.standard} />
                      <KeyValue label="Rating" value={parsed.rating} />
                    </div>
                    {parsed.otherSpecs.length > 0 && (
                      <div className="mt-2 flex flex-wrap gap-1.5">
                        {parsed.otherSpecs.map((t) => (
                          <Badge key={t}>{t}</Badge>
                        ))}
                      </div>
                    )}
                  </div>
                )}
              </CardBody>
            </Card>
          )}

          {/* STEP 2 — SEARCH EXISTING */}
          {step === 1 && (
            <Card>
              <CardHeader
                icon={<SearchCheck className="h-4 w-4" />}
                title="Step 2 — Search Existing Materials"
                subtitle="Check the catalogue before creating a new record to avoid duplicates"
              />
              <CardBody className="space-y-4">
                <SearchInput value={searchTerm} onChange={setSearchTerm} placeholder="Search by keywords, noun, manufacturer, part number…" />
                {searchResults.length === 0 ? (
                  <EmptyState
                    title={searchTerm ? "No similar materials found" : "Enter search keywords"}
                    message={searchTerm ? "You can proceed — this looks like a new material." : "The raw description was carried over automatically."}
                  />
                ) : (
                  <div className="space-y-3">
                    {searchResults.map((r) => (
                      <DuplicateResultCard key={r.material.id} result={r} onCompare={setCompareWith} />
                    ))}
                  </div>
                )}
              </CardBody>
            </Card>
          )}

          {/* STEP 3 — CATEGORY */}
          {step === 2 && (
            <Card>
              <CardHeader
                icon={<FolderTree className="h-4 w-4" />}
                title="Step 3 — Select Category"
                subtitle="Pick the position in the industrial taxonomy"
              />
              <CardBody>
                <div className="max-h-96 overflow-y-auto rounded-xl border border-steel-100 p-3">
                  {roots.map((r) => renderCategory(r.id, 0))}
                </div>
                {category && (
                  <p className="mt-3 text-xs text-steel-500">
                    Selected: <span className="font-semibold text-ink-900">{category.path.join(" › ")}</span>
                  </p>
                )}
              </CardBody>
            </Card>
          )}

          {/* STEP 4 — NOUN */}
          {step === 3 && (
            <Card>
              <CardHeader icon={<Tag className="h-4 w-4" />} title="Step 4 — Select Noun" subtitle="The primary name of the material" />
              <CardBody className="space-y-4">
                <SearchInput value={nounFilter} onChange={setNounFilter} placeholder="Search nouns…" />
                <div className="grid max-h-96 grid-cols-1 gap-2 overflow-y-auto sm:grid-cols-2">
                  {filteredNouns.map((n) => (
                    <button
                      key={n.id}
                      onClick={() => {
                        setNounId(n.id);
                        setModifierId(null);
                        if (!categoryId) setCategoryId(n.categoryId);
                      }}
                      className={cn(
                        "rounded-xl border p-3 text-left transition",
                        nounId === n.id
                          ? "border-signal-600 bg-signal-500/5 ring-2 ring-signal-500/20"
                          : "border-steel-100 hover:border-steel-200 hover:bg-steel-50"
                      )}
                    >
                      <p className="text-sm font-bold text-ink-900">{n.name}</p>
                      <p className="mt-0.5 line-clamp-2 text-xs text-steel-500">{n.definition}</p>
                      <p className="mt-1.5 text-[11px] font-medium text-signal-600">{n.modifierIds.length} modifiers</p>
                    </button>
                  ))}
                </div>
              </CardBody>
            </Card>
          )}

          {/* STEP 5 — MODIFIER */}
          {step === 4 && (
            <Card>
              <CardHeader
                icon={<SlidersHorizontal className="h-4 w-4" />}
                title="Step 5 — Select Modifier"
                subtitle={noun ? `Modifiers applicable to ${noun.name}` : "Select a noun first"}
              />
              <CardBody>
                {!noun ? (
                  <EmptyState title="No noun selected" message="Go back to Step 4 and select a noun." />
                ) : (
                  <div className="grid grid-cols-1 gap-2 sm:grid-cols-2 md:grid-cols-3">
                    {applicableModifiers.map((m) => (
                      <button
                        key={m.id}
                        onClick={() => setModifierId(m.id)}
                        className={cn(
                          "rounded-xl border p-3 text-left transition",
                          modifierId === m.id
                            ? "border-signal-600 bg-signal-500/5 ring-2 ring-signal-500/20"
                            : "border-steel-100 hover:border-steel-200 hover:bg-steel-50"
                        )}
                      >
                        <p className="text-sm font-bold text-ink-900">{m.name}</p>
                        <p className="mt-0.5 line-clamp-2 text-xs text-steel-500">{m.definition}</p>
                      </button>
                    ))}
                  </div>
                )}
              </CardBody>
            </Card>
          )}

          {/* STEP 6 — SPECIFICATIONS */}
          {step === 5 && (
            <Card>
              <CardHeader
                icon={<ClipboardList className="h-4 w-4" />}
                title="Step 6 — Technical Specifications"
                subtitle={template ? `${template.name} · fields marked * are mandatory` : "Template loads from the selected noun"}
              />
              <CardBody>
                {!template ? (
                  <EmptyState title="No template loaded" message="Select a noun and modifier first." />
                ) : (
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    {[...template.attributes]
                      .sort((a, b) => a.sequence - b.sequence)
                      .map((attribute) => (
                        <AttributeInput
                          key={attribute.id}
                          attribute={attribute}
                          specs={specs}
                          showError={showValidation}
                          onChange={(key, value) => setSpecs((prev) => ({ ...prev, [key]: value }))}
                        />
                      ))}
                  </div>
                )}
                {showValidation && missingMandatory.length > 0 && (
                  <div className="mt-4 rounded-lg bg-red-50 px-4 py-3 text-xs font-medium text-red-700 ring-1 ring-red-200">
                    Missing mandatory attributes: {missingMandatory.map((a) => a.label).join(", ")}
                  </div>
                )}
              </CardBody>
            </Card>
          )}

          {/* STEP 7 — REVIEW */}
          {step === 6 && (
            <Card>
              <CardHeader
                icon={<ShieldCheck className="h-4 w-4" />}
                title="Step 7 — Review Material Record"
                subtitle="Verify everything before submitting to the catalogue"
              />
              <CardBody className="space-y-4">
                <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                  <div className="rounded-xl border border-steel-100 p-4">
                    <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-steel-500">Classification</p>
                    <KeyValue label="Category" value={category?.path.join(" › ")} />
                    <KeyValue label="Noun" value={noun?.name} />
                    <KeyValue label="Modifier" value={modifier?.name} />
                    <KeyValue label="Template" value={template?.name} />
                  </div>
                  <div className="rounded-xl border border-steel-100 p-4">
                    <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-steel-500">Quality Indicators</p>
                    <KeyValue label="Data Completeness" value={`${completeness}%`} />
                    <KeyValue label="Mandatory Fields" value={missingMandatory.length === 0 ? "All complete ✓" : `${missingMandatory.length} missing`} />
                    <KeyValue label="Top Duplicate Score" value={`${topDuplicateScore}%`} />
                    <KeyValue
                      label="Duplicate Verdict"
                      value={duplicates[0] ? <ClassificationBadge classification={duplicates[0].classification} /> : "No candidates"}
                    />
                  </div>
                </div>

                <div className="rounded-xl border border-steel-100 p-4">
                  <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-steel-500">Technical Attributes</p>
                  <div className="grid grid-cols-1 gap-x-6 sm:grid-cols-2">
                    {template?.attributes
                      .filter((a) => specs[a.key] !== undefined && specs[a.key] !== "")
                      .map((a) => (
                        <KeyValue key={a.id} label={a.label} value={`${specs[a.key]}${a.unit ? ` ${a.unit}` : ""}`} />
                      ))}
                  </div>
                </div>

                {topDuplicateScore >= 75 && duplicates[0] && (
                  <div className="rounded-xl bg-amber-50 p-4 ring-1 ring-amber-200">
                    <p className="text-xs font-semibold text-amber-700">
                      ⚠ A {duplicates[0].classification.toLowerCase()} exists: {duplicates[0].material.code} — {duplicates[0].material.shortDescription}
                    </p>
                    <Button variant="subtle" className="mt-2" onClick={() => setCompareWith(duplicates[0])}>
                      Compare before submitting
                    </Button>
                  </div>
                )}

                <div className="flex justify-end">
                  <Button onClick={submit} disabled={!noun || !modifier || !categoryId}>
                    <CheckCircle2 className="h-4 w-4" /> {app.dataSource === "firestore" ? "Submit for Approval" : "Submit Material Record"}
                  </Button>
                </div>
              </CardBody>
            </Card>
          )}

          {/* NAVIGATION */}
          <div className="flex items-center justify-between">
            <Button variant="ghost" disabled={step === 0} onClick={() => setStep((s) => Math.max(0, s - 1))}>
              <ArrowLeft className="h-4 w-4" /> Back
            </Button>
            {step < STEPS.length - 1 && (
              <Button onClick={goNext} disabled={!canNext()}>
                Next <ArrowRight className="h-4 w-4" />
              </Button>
            )}
          </div>
        </div>

        {/* LIVE PREVIEW SIDEBAR */}
        <div className="space-y-5">
          <DescriptionPreview
            shortDescription={shortDescription}
            longDescription={longDescription}
            completeness={completeness}
            duplicateRisk={noun ? topDuplicateScore : undefined}
          />

          <Card>
            <CardHeader title="Wizard Context" subtitle="Where you are and what has been captured" />
            <CardBody>
              <KeyValue label="Current Step" value={`${step + 1} of ${STEPS.length} — ${STEPS[step]}`} />
              <KeyValue label="Category" value={category?.path.join(" › ")} />
              <KeyValue label="Noun" value={noun?.name} />
              <KeyValue label="Modifier" value={modifier?.name} />
              <KeyValue label="Specs Entered" value={Object.values(specs).filter((v) => v !== "" && v !== undefined).length} />
            </CardBody>
          </Card>

          {noun && duplicates.length > 0 && step >= 2 && (
            <Card>
              <CardHeader title="Duplicate Watch" subtitle="Highest scoring existing materials" />
              <CardBody className="space-y-2">
                {duplicates.slice(0, 3).map((d) => (
                  <button
                    key={d.material.id}
                    onClick={() => setCompareWith(d)}
                    className="flex w-full items-center justify-between gap-2 rounded-lg border border-steel-100 px-3 py-2 text-left hover:bg-steel-50"
                  >
                    <span className="min-w-0">
                      <span className="block truncate text-xs font-semibold text-ink-900">{d.material.shortDescription}</span>
                      <span className="font-mono text-[10px] text-steel-500">{d.material.code}</span>
                    </span>
                    <span
                      className={cn(
                        "text-sm font-bold",
                        d.score >= 90 ? "text-red-600" : d.score >= 75 ? "text-amber-600" : d.score >= 50 ? "text-sky-600" : "text-emerald-600"
                      )}
                    >
                      {d.score}%
                    </span>
                  </button>
                ))}
              </CardBody>
            </Card>
          )}
        </div>
      </div>

      {/* COMPARISON MODAL */}
      <Modal
        open={Boolean(compareWith)}
        onClose={() => setCompareWith(null)}
        title="Side-by-Side Comparison"
        subtitle={compareWith ? `${compareWith.score}% similarity — ${compareWith.classification}` : undefined}
        size="xl"
      >
        {compareWith && <ComparisonView request={draft} existing={compareWith.material} />}
      </Modal>
    </div>
  );
}
