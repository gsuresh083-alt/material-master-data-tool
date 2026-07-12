import { useState } from "react";
import { Settings as SettingsIcon, Save, RotateCcw, BookText } from "lucide-react";
import { useApp } from "../store/AppStore";
import { defaultSettings, standardizationRules } from "../data/settings";
import { generateMaterialCode } from "../services/materialCode";
import { Card, CardBody, CardHeader } from "../components/ui/Card";
import { Button, Field, Input, Select } from "../components/ui/controls";
import { Badge } from "../components/ui/Badge";

export function Settings() {
  const { settings, updateSettings, resetAll, categories, pushToast } = useApp();
  const [draft, setDraft] = useState(settings);

  const rule = draft.descriptionRule;
  const setRule = (patch: Partial<typeof rule>) => setDraft({ ...draft, descriptionRule: { ...rule, ...patch } });

  const save = () => {
    updateSettings(draft);
    pushToast({ title: "Settings saved", body: "Description rules apply immediately to new generations.", tone: "success" });
  };

  const sampleCategory = categories.find((c) => c.path[0] === "Mechanical");

  const move = (index: number, dir: -1 | 1) => {
    const seq = [...rule.attributeSequence];
    const swap = index + dir;
    if (swap < 0 || swap >= seq.length) return;
    [seq[index], seq[swap]] = [seq[swap], seq[index]];
    setRule({ attributeSequence: seq });
  };

  return (
    <div className="space-y-5">
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
        <Card>
          <CardHeader icon={<SettingsIcon className="h-4 w-4" />} title="Description Generation Rules" subtitle="Controls the standardized short & long description engine" />
          <CardBody className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <Field label="Separator">
                <Select value={rule.separator} onChange={(e) => setRule({ separator: e.target.value })}>
                  <option value=", ">Comma ( , )</option>
                  <option value="; ">Semicolon ( ; )</option>
                  <option value=" | ">Pipe ( | )</option>
                  <option value=" ">Space</option>
                </Select>
              </Field>
              <Field label="Max Short Description Length">
                <Input
                  type="number"
                  min={20}
                  max={200}
                  value={rule.maxShortLength}
                  onChange={(e) => setRule({ maxShortLength: Number(e.target.value) || 80 })}
                />
              </Field>
            </div>

            {[
              { key: "uppercase" as const, label: "Convert descriptions to UPPERCASE" },
              { key: "unitFormatting" as const, label: "Apply unit formatting (25 → 25 MM)" },
              { key: "includeManufacturer" as const, label: "Include manufacturer in short description" },
              { key: "includeModel" as const, label: "Include model number in short description" }
            ].map((opt) => (
              <label key={opt.key} className="flex cursor-pointer items-center justify-between rounded-lg border border-steel-100 px-3 py-2.5">
                <span className="text-sm text-ink-900">{opt.label}</span>
                <input
                  type="checkbox"
                  checked={rule[opt.key]}
                  onChange={(e) => setRule({ [opt.key]: e.target.checked } as Partial<typeof rule>)}
                  className="h-4 w-4 accent-signal-600"
                />
              </label>
            ))}

            <div>
              <p className="mb-2 text-xs font-semibold text-ink-800">Attribute Sequence</p>
              <div className="space-y-1.5">
                {rule.attributeSequence.map((role, i) => (
                  <div key={role} className="flex items-center justify-between rounded-lg bg-steel-50 px-3 py-2">
                    <span className="text-xs font-medium uppercase text-ink-900">
                      {i + 1}. {role}
                    </span>
                    <span className="flex gap-1">
                      <Button variant="ghost" className="px-2 py-1" disabled={i === 0} onClick={() => move(i, -1)}>
                        ↑
                      </Button>
                      <Button variant="ghost" className="px-2 py-1" disabled={i === rule.attributeSequence.length - 1} onClick={() => move(i, 1)}>
                        ↓
                      </Button>
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </CardBody>
        </Card>

        <div className="space-y-5">
          <Card>
            <CardHeader title="Material Code Generation" subtitle="Keep coding simple and configurable — intelligence lives in attributes, not codes" />
            <CardBody className="space-y-4">
              <Field label="Code Format">
                <Select
                  value={draft.materialCodeFormat}
                  onChange={(e) => setDraft({ ...draft, materialCodeFormat: e.target.value as typeof draft.materialCodeFormat })}
                >
                  <option value="MAT">Plain Sequential (MAT-000001)</option>
                  <option value="CATEGORY">Category Prefix (MEC-000001)</option>
                </Select>
              </Field>
              <Field label="Next Sequence Number">
                <Input
                  type="number"
                  value={draft.nextSequence}
                  onChange={(e) => setDraft({ ...draft, nextSequence: Number(e.target.value) || draft.nextSequence })}
                />
              </Field>
              <div className="rounded-lg bg-steel-50 px-3 py-2.5">
                <p className="text-[10px] font-semibold uppercase tracking-wide text-steel-500">Next code preview</p>
                <p className="font-mono text-sm font-bold text-signal-600">
                  {generateMaterialCode(draft, draft.materialCodeFormat === "CATEGORY" ? sampleCategory : undefined)}
                  {draft.materialCodeFormat === "CATEGORY" && <span className="ml-2 text-[10px] font-normal text-steel-500">(for a Mechanical item)</span>}
                </p>
              </div>
            </CardBody>
          </Card>

          <Card>
            <CardHeader icon={<BookText className="h-4 w-4" />} title="Standardization Dictionary" subtitle="Units and abbreviations applied by the engine" />
            <CardBody>
              <div className="grid max-h-56 grid-cols-1 gap-1.5 overflow-y-auto sm:grid-cols-2">
                {standardizationRules.map((r) => (
                  <div key={`${r.from}-${r.to}`} className="flex items-center justify-between rounded-lg border border-steel-100 px-3 py-1.5 text-xs">
                    <span className="text-steel-500">{r.from}</span>
                    <span className="mx-2 text-steel-500">→</span>
                    <span className="font-bold text-ink-900">{r.to}</span>
                    <Badge tone={r.type === "unit" ? "info" : "neutral"} className="ml-2">
                      {r.type}
                    </Badge>
                  </div>
                ))}
              </div>
            </CardBody>
          </Card>
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3">
        <Button variant="danger" onClick={() => {
          resetAll();
          setDraft(defaultSettings);
          pushToast({ title: "Application data reset", body: "All local data restored to seed state.", tone: "warning" });
        }}>
          <RotateCcw className="h-4 w-4" /> Reset All Local Data
        </Button>
        <Button onClick={save}>
          <Save className="h-4 w-4" /> Save Settings
        </Button>
      </div>
    </div>
  );
}
