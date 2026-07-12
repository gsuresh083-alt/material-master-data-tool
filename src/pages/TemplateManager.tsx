import { useMemo, useRef, useState } from "react";
import { ClipboardList, Plus, Trash2, ChevronUp, ChevronDown, Eye, Download, Upload } from "lucide-react";
import { useApp } from "../store/AppStore";
import { useAuth } from "../store/AuthStore";
import type { Attribute, AttributeDataType, AttributeTemplate } from "../types";
import { generateShortDescription, generateLongDescription } from "../services/descriptionEngine";
import { exportTemplatesToExcel, importTemplatesFromExcel } from "../services/templateExcel";
import type { ParsedTemplates } from "../services/templateSheet";
import { Card, CardBody, CardHeader } from "../components/ui/Card";
import { Button, Field, Input, Select } from "../components/ui/controls";
import { Badge } from "../components/ui/Badge";
import { Modal } from "../components/ui/Modal";
import { uid, cn } from "../utils/cn";

const DATA_TYPES: AttributeDataType[] = ["Text", "Number", "Dropdown", "Boolean", "Date"];
const ROLES: NonNullable<Attribute["descriptionRole"]>[] = ["primary", "secondary", "manufacturer", "model", "partNumber"];

export function TemplateManager() {
  const { templates, nouns, modifiers, categories, settings, saveTemplate, importTemplateData, pushToast } = useApp();
  const { role } = useAuth();
  const canGovern = role === "reviewer" || role === "admin";
  const [selectedId, setSelectedId] = useState(templates[0]?.id ?? "");
  const [draft, setDraft] = useState<AttributeTemplate | null>(null);
  const [showPreview, setShowPreview] = useState(false);
  const [showNew, setShowNew] = useState(false);
  const [newName, setNewName] = useState("");
  const [newNounId, setNewNounId] = useState(nouns[0]?.id ?? "");
  const [importResult, setImportResult] = useState<ParsedTemplates | null>(null);
  const [busy, setBusy] = useState(false);
  const fileInput = useRef<HTMLInputElement>(null);

  const template = draft ?? templates.find((t) => t.id === selectedId) ?? templates[0];
  const dirty = Boolean(draft);

  const beginEdit = () => {
    const source = templates.find((t) => t.id === selectedId);
    if (source) setDraft(JSON.parse(JSON.stringify(source)));
  };

  const mutate = (fn: (t: AttributeTemplate) => void) => {
    setDraft((prev) => {
      const base = prev ?? JSON.parse(JSON.stringify(templates.find((t) => t.id === selectedId)));
      const next = { ...base, attributes: [...base.attributes] } as AttributeTemplate;
      fn(next);
      return next;
    });
  };

  const updateAttr = (id: string, patch: Partial<Attribute>) =>
    mutate((t) => {
      t.attributes = t.attributes.map((a) => (a.id === id ? { ...a, ...patch } : a));
    });

  const removeAttr = (id: string) =>
    mutate((t) => {
      t.attributes = t.attributes.filter((a) => a.id !== id).map((a, i) => ({ ...a, sequence: i + 1 }));
    });

  const moveAttr = (id: string, dir: -1 | 1) =>
    mutate((t) => {
      const sorted = [...t.attributes].sort((a, b) => a.sequence - b.sequence);
      const idx = sorted.findIndex((a) => a.id === id);
      const swap = idx + dir;
      if (swap < 0 || swap >= sorted.length) return;
      [sorted[idx], sorted[swap]] = [sorted[swap], sorted[idx]];
      t.attributes = sorted.map((a, i) => ({ ...a, sequence: i + 1 }));
    });

  const addAttr = () =>
    mutate((t) => {
      t.attributes = [
        ...t.attributes,
        {
          id: uid("attr"),
          key: `attribute${t.attributes.length + 1}`,
          label: "New Attribute",
          mandatory: false,
          dataType: "Text",
          sequence: t.attributes.length + 1
        }
      ];
    });

  const save = () => {
    if (!draft) return;
    const missingUnit = draft.attributes.filter((a) => a.dataType === "Number" && !a.unit?.trim());
    if (missingUnit.length > 0) {
      pushToast({
        title: "Unit of Measure is required for Number attributes",
        body: `Set a unit for: ${missingUnit.map((a) => a.label).join(", ")}. Use NOS for a count with no physical unit.`,
        tone: "danger"
      });
      return;
    }
    saveTemplate(draft);
    pushToast({ title: `Template "${draft.name}" saved`, tone: "success" });
    setDraft(null);
  };

  const createTemplate = () => {
    if (!newName.trim()) {
      pushToast({ title: "Template name is required", tone: "warning" });
      return;
    }
    const created: AttributeTemplate = {
      id: uid("tmpl"),
      name: newName.trim(),
      nounId: newNounId,
      attributes: [],
      status: "Draft"
    };
    saveTemplate(created);
    setSelectedId(created.id);
    setDraft(created);
    setShowNew(false);
    setNewName("");
    pushToast({ title: "Template created", body: "Add attributes below, then save.", tone: "success" });
  };

  const exportExcel = async () => {
    setBusy(true);
    try {
      await exportTemplatesToExcel(templates, nouns, modifiers, categories);
      pushToast({ title: "Templates exported", body: `${templates.length} templates written to Material-Templates.xlsx`, tone: "success" });
    } catch (error) {
      console.error(error);
      pushToast({ title: "Export failed", tone: "danger" });
    } finally {
      setBusy(false);
    }
  };

  const onFilePicked = async (file: File) => {
    setBusy(true);
    try {
      const result = await importTemplatesFromExcel(file, nouns, modifiers, templates, categories);
      setImportResult(result);
    } catch (error) {
      console.error(error);
      pushToast({ title: "Could not read file", body: "Ensure it is an .xlsx with a Templates sheet.", tone: "danger" });
    } finally {
      setBusy(false);
      if (fileInput.current) fileInput.current.value = "";
    }
  };

  const applyImport = () => {
    if (!importResult) return;
    importTemplateData({
      templates: importResult.templates,
      newNouns: importResult.newNouns,
      updatedNouns: importResult.updatedNouns,
      newModifiers: importResult.newModifiers
    });
    const bits = [`${importResult.created} created`, `${importResult.updated} updated`];
    if (importResult.newNouns.length) bits.push(`${importResult.newNouns.length} new nouns`);
    if (importResult.newModifiers.length) bits.push(`${importResult.newModifiers.length} new modifiers`);
    pushToast({ title: "Templates imported", body: bits.join(" · "), tone: "success" });
    if (importResult.templates[0]) setSelectedId(importResult.templates[0].id);
    setImportResult(null);
    setDraft(null);
  };

  // Preview description with sample values
  const previewData = useMemo(() => {
    if (!template) return { short: "", long: "" };
    const noun = nouns.find((n) => n.id === template.nounId);
    const previewModifierId = template.modifierIds?.[0] ?? noun?.modifierIds[0];
    const modifier = modifiers.find((m) => m.id === previewModifierId);
    const sample = Object.fromEntries(
      template.attributes.map((a) => [
        a.key,
        a.dataType === "Number" ? 25 : a.allowedValues?.[0] ?? (a.descriptionRole === "manufacturer" ? "ACME" : a.descriptionRole === "model" ? "MX-100" : "SAMPLE")
      ])
    );
    return {
      short: generateShortDescription(noun, modifier, template, sample, settings),
      long: generateLongDescription(noun, modifier, template, sample, settings)
    };
  }, [template, nouns, modifiers, settings]);

  if (!template) return null;

  const sortedAttrs = [...template.attributes].sort((a, b) => a.sequence - b.sequence);

  return (
    <div className="space-y-5">
      <Card>
        <CardHeader
          icon={<ClipboardList className="h-4 w-4" />}
          title="Attribute Template Manager"
          subtitle="Define which technical attributes each material family captures"
          action={
            <div className="flex flex-wrap gap-2">
              <Button variant="subtle" onClick={exportExcel} disabled={busy}>
                <Download className="h-4 w-4" /> Export Excel
              </Button>
              {canGovern && (
                <>
                  <Button variant="subtle" onClick={() => fileInput.current?.click()} disabled={busy}>
                    <Upload className="h-4 w-4" /> Import Excel
                  </Button>
                  <Button onClick={() => setShowNew(true)}>
                    <Plus className="h-4 w-4" /> New Template
                  </Button>
                </>
              )}
              <input
                ref={fileInput}
                type="file"
                accept=".xlsx,.xls"
                className="hidden"
                onChange={(e) => {
                  const file = e.target.files?.[0];
                  if (file) void onFilePicked(file);
                }}
              />
            </div>
          }
        />
        <CardBody className="flex flex-col gap-3 sm:flex-row sm:items-end">
          <Field label="Template">
            <Select
              className="sm:w-80"
              value={template.id}
              onChange={(e) => {
                setSelectedId(e.target.value);
                setDraft(null);
              }}
            >
              {templates.map((t) => (
                <option key={t.id} value={t.id}>
                  {t.name} ({t.attributes.length} attributes){t.status === "Draft" ? " — DRAFT" : ""}
                </option>
              ))}
            </Select>
          </Field>
          <div className="flex gap-2">
            {!dirty ? (
              canGovern && (
                <Button variant="subtle" onClick={beginEdit}>
                  Edit Template
                </Button>
              )
            ) : (
              <>
                <Button onClick={save}>Save Template</Button>
                <Button variant="ghost" onClick={() => setDraft(null)}>
                  Discard
                </Button>
              </>
            )}
            <Button variant="ghost" onClick={() => setShowPreview(true)}>
              <Eye className="h-4 w-4" /> Preview Description
            </Button>
          </div>
        </CardBody>
      </Card>

      <Card>
        <CardHeader
          title={template.name}
          subtitle={`Noun: ${nouns.find((n) => n.id === template.nounId)?.name ?? "—"} · ${sortedAttrs.length} attributes · ${sortedAttrs.filter((a) => a.mandatory).length} mandatory`}
          action={
            <div className="flex items-center gap-2">
              {template.unspsc && (
                <Badge tone={template.unspsc === "TBD" ? "warning" : "info"}>UNSPSC: {template.unspsc}</Badge>
              )}
              <Badge tone={template.status === "Draft" ? "warning" : "success"}>{template.status}</Badge>
              {dirty && (
                <>
                  <Button variant="subtle" onClick={() => mutate((t) => { t.status = t.status === "Draft" ? "Active" : "Draft"; })}>
                    Mark {template.status === "Draft" ? "Active" : "Draft"}
                  </Button>
                  <Button variant="subtle" onClick={addAttr}>
                    <Plus className="h-4 w-4" /> Add Attribute
                  </Button>
                </>
              )}
            </div>
          }
        />
        {dirty && (
          <div className="border-b border-steel-100 px-5 py-3">
            <Field label="UNSPSC Code" hint="TBD until confirmed by data governance">
              <Input
                className="max-w-xs"
                value={template.unspsc ?? ""}
                placeholder="e.g. 31161800 or TBD"
                onChange={(e) => mutate((t) => { t.unspsc = e.target.value.trim().toUpperCase() || undefined; })}
              />
            </Field>
          </div>
        )}
        <div className="overflow-x-auto">
          <table className="w-full min-w-[960px] text-sm">
            <thead>
              <tr className="border-b border-steel-100 text-left text-[11px] uppercase tracking-wide text-steel-500">
                <th className="w-16 px-4 py-2.5 font-semibold">Seq</th>
                <th className="px-4 py-2.5 font-semibold">Label</th>
                <th className="px-4 py-2.5 font-semibold">Data Type</th>
                <th className="px-4 py-2.5 font-semibold">Unit</th>
                <th className="px-4 py-2.5 font-semibold">Mandatory</th>
                <th className="px-4 py-2.5 font-semibold">Description Role</th>
                <th className="px-4 py-2.5 font-semibold">Allowed Values</th>
                {dirty && <th className="px-4 py-2.5 font-semibold" />}
              </tr>
            </thead>
            <tbody>
              {sortedAttrs.map((a, i) => (
                <tr key={a.id} className={cn("border-b border-steel-50", dirty && "hover:bg-steel-50")}>
                  <td className="px-4 py-2">
                    <div className="flex items-center gap-1">
                      <span className="w-5 text-xs font-semibold text-steel-500">{a.sequence}</span>
                      {dirty && (
                        <span className="flex flex-col">
                          <button onClick={() => moveAttr(a.id, -1)} disabled={i === 0} className="text-steel-500 hover:text-ink-900 disabled:opacity-30">
                            <ChevronUp className="h-3.5 w-3.5" />
                          </button>
                          <button onClick={() => moveAttr(a.id, 1)} disabled={i === sortedAttrs.length - 1} className="text-steel-500 hover:text-ink-900 disabled:opacity-30">
                            <ChevronDown className="h-3.5 w-3.5" />
                          </button>
                        </span>
                      )}
                    </div>
                  </td>
                  <td className="px-4 py-2">
                    {dirty ? (
                      <Input value={a.label} onChange={(e) => updateAttr(a.id, { label: e.target.value })} className="max-w-[180px]" />
                    ) : (
                      <span className="font-medium text-ink-900">
                        {a.label}
                        {a.mandatory && <span className="ml-0.5 text-red-500">*</span>}
                      </span>
                    )}
                  </td>
                  <td className="px-4 py-2">
                    {dirty ? (
                      <Select value={a.dataType} onChange={(e) => updateAttr(a.id, { dataType: e.target.value as AttributeDataType })} className="max-w-[130px]">
                        {DATA_TYPES.map((d) => (
                          <option key={d}>{d}</option>
                        ))}
                      </Select>
                    ) : (
                      <Badge>{a.dataType}</Badge>
                    )}
                  </td>
                  <td className="px-4 py-2">
                    {dirty ? (
                      <div>
                        <Input
                          value={a.unit ?? ""}
                          onChange={(e) => updateAttr(a.id, { unit: e.target.value.toUpperCase() || undefined })}
                          className={cn("max-w-[90px]", a.dataType === "Number" && !a.unit?.trim() && "border-red-400 focus:ring-red-400")}
                          placeholder={a.dataType === "Number" ? "required" : "—"}
                        />
                        {a.dataType === "Number" && !a.unit?.trim() && (
                          <p className="mt-0.5 text-[10px] text-red-600">Required — use NOS for a count</p>
                        )}
                      </div>
                    ) : (
                      <span className="text-xs text-steel-500">{a.unit ?? "—"}</span>
                    )}
                  </td>
                  <td className="px-4 py-2">
                    {dirty ? (
                      <input
                        type="checkbox"
                        checked={a.mandatory}
                        onChange={(e) => updateAttr(a.id, { mandatory: e.target.checked })}
                        className="h-4 w-4 accent-signal-600"
                      />
                    ) : a.mandatory ? (
                      <Badge tone="danger">Mandatory</Badge>
                    ) : (
                      <Badge>Optional</Badge>
                    )}
                  </td>
                  <td className="px-4 py-2">
                    {dirty ? (
                      <Select
                        value={a.descriptionRole ?? ""}
                        onChange={(e) => updateAttr(a.id, { descriptionRole: (e.target.value || undefined) as Attribute["descriptionRole"] })}
                        className="max-w-[150px]"
                      >
                        <option value="">— none —</option>
                        {ROLES.map((r) => (
                          <option key={r}>{r}</option>
                        ))}
                      </Select>
                    ) : (
                      <span className="text-xs text-steel-500">{a.descriptionRole ?? "—"}</span>
                    )}
                  </td>
                  <td className="max-w-[220px] px-4 py-2">
                    {dirty && a.dataType === "Dropdown" ? (
                      <Input
                        value={(a.allowedValues ?? []).join(", ")}
                        onChange={(e) =>
                          updateAttr(a.id, {
                            allowedValues: e.target.value
                              .split(",")
                              .map((v) => v.trim().toUpperCase())
                              .filter(Boolean)
                          })
                        }
                        placeholder="A, B, C"
                      />
                    ) : (
                      <span className="line-clamp-1 text-xs text-steel-500">{a.allowedValues?.join(", ") ?? "—"}</span>
                    )}
                  </td>
                  {dirty && (
                    <td className="px-4 py-2 text-right">
                      <button onClick={() => removeAttr(a.id)} className="rounded p-1.5 text-steel-500 hover:bg-red-50 hover:text-red-600">
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </td>
                  )}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>

      {/* PREVIEW */}
      <Modal open={showPreview} onClose={() => setShowPreview(false)} title="Generated Description Preview" subtitle="Using sample values for every attribute" size="lg">
        <div className="space-y-3">
          <div>
            <p className="text-[10px] font-semibold uppercase tracking-wide text-steel-500">Short Description</p>
            <p className="mt-1 rounded-lg bg-steel-50 px-3 py-2 font-mono text-sm font-semibold text-ink-900">{previewData.short || "—"}</p>
          </div>
          <div>
            <p className="text-[10px] font-semibold uppercase tracking-wide text-steel-500">Long Description</p>
            <p className="mt-1 rounded-lg bg-steel-50 px-3 py-2 font-mono text-xs leading-relaxed text-ink-800">{previewData.long || "—"}</p>
          </div>
        </div>
      </Modal>

      {/* NEW TEMPLATE */}
      <Modal
        open={showNew}
        onClose={() => setShowNew(false)}
        title="Create Template"
        footer={
          <>
            <Button variant="ghost" onClick={() => setShowNew(false)}>
              Cancel
            </Button>
            <Button onClick={createTemplate}>Create</Button>
          </>
        }
      >
        <div className="space-y-4">
          <Field label="Template Name" required>
            <Input value={newName} onChange={(e) => setNewName(e.target.value)} placeholder="e.g. Actuator Technical Template" />
          </Field>
          <Field label="Noun">
            <Select value={newNounId} onChange={(e) => setNewNounId(e.target.value)}>
              {nouns.map((n) => (
                <option key={n.id} value={n.id}>
                  {n.name}
                </option>
              ))}
            </Select>
          </Field>
        </div>
      </Modal>

      {/* IMPORT PREVIEW */}
      <Modal
        open={Boolean(importResult)}
        onClose={() => setImportResult(null)}
        title="Import Templates from Excel"
        subtitle="Review before applying — nothing is saved until you confirm"
        size="lg"
        footer={
          <>
            <Button variant="ghost" onClick={() => setImportResult(null)}>
              Cancel
            </Button>
            <Button onClick={applyImport} disabled={!importResult || importResult.errors.length > 0 || importResult.templates.length === 0}>
              Apply {importResult ? importResult.templates.length : 0} Templates
            </Button>
          </>
        }
      >
        {importResult && (
          <div className="space-y-4">
            <div className="flex flex-wrap gap-2">
              <Badge tone="success">{importResult.created} templates new</Badge>
              <Badge tone="info">{importResult.updated} updated</Badge>
              {importResult.newNouns.length > 0 && <Badge tone="warning">{importResult.newNouns.length} new nouns</Badge>}
              {importResult.newModifiers.length > 0 && <Badge tone="warning">{importResult.newModifiers.length} new modifiers</Badge>}
              {importResult.errors.length > 0 && <Badge tone="danger">{importResult.errors.length} errors</Badge>}
            </div>

            {(importResult.newNouns.length > 0 || importResult.newModifiers.length > 0) && importResult.errors.length === 0 && (
              <div className="rounded-lg bg-amber-50 p-3 text-xs text-amber-800 ring-1 ring-amber-200">
                {importResult.newNouns.length > 0 && (
                  <p>
                    <span className="font-semibold">New nouns will be created:</span>{" "}
                    {importResult.newNouns.slice(0, 30).map((n) => n.name).join(", ")}
                    {importResult.newNouns.length > 30 ? `, +${importResult.newNouns.length - 30} more` : ""} (default category General Items — recategorize later).
                  </p>
                )}
                {importResult.newModifiers.length > 0 && (
                  <p className="mt-1">
                    <span className="font-semibold">New modifiers:</span>{" "}
                    {importResult.newModifiers.slice(0, 40).map((m) => m.name).join(", ")}
                    {importResult.newModifiers.length > 40 ? `, +${importResult.newModifiers.length - 40} more` : ""}.
                  </p>
                )}
              </div>
            )}

            {importResult.errors.length > 0 ? (
              <div className="rounded-lg bg-red-50 p-3 ring-1 ring-red-200">
                <p className="mb-1 text-xs font-semibold text-red-700">Fix these in the spreadsheet and re-import — no changes were applied:</p>
                <ul className="max-h-48 space-y-1 overflow-y-auto text-xs text-red-700">
                  {importResult.errors.map((e, i) => (
                    <li key={i}>• {e}</li>
                  ))}
                </ul>
              </div>
            ) : (
              <div className="max-h-64 overflow-y-auto rounded-lg border border-steel-100">
                <table className="w-full text-xs">
                  <thead>
                    <tr className="border-b border-steel-100 text-left text-steel-500">
                      <th className="px-3 py-1.5 font-semibold">Template</th>
                      <th className="px-3 py-1.5 font-semibold">Noun</th>
                      <th className="px-3 py-1.5 font-semibold">Attributes</th>
                      <th className="px-3 py-1.5 font-semibold">Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {importResult.templates.map((t) => (
                      <tr key={t.id} className="border-b border-steel-50">
                        <td className="px-3 py-1.5 font-medium text-ink-900">{t.name}</td>
                        <td className="px-3 py-1.5 text-steel-500">{nouns.find((n) => n.id === t.nounId)?.name ?? "—"}</td>
                        <td className="px-3 py-1.5 text-steel-500">{t.attributes.length}</td>
                        <td className="px-3 py-1.5">
                          <Badge tone={t.status === "Draft" ? "warning" : "success"}>{t.status}</Badge>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        )}
      </Modal>
    </div>
  );
}
