import { useMemo, useState } from "react";
import { Plus, Pencil, Link2, Tags } from "lucide-react";
import { useApp } from "../store/AppStore";
import { useAuth } from "../store/AuthStore";
import type { Noun } from "../types";
import { Card, CardHeader } from "../components/ui/Card";
import { Button, Field, Input, Select, Textarea } from "../components/ui/controls";
import { SearchInput } from "../components/ui/misc";
import { Badge } from "../components/ui/Badge";
import { Modal } from "../components/ui/Modal";

export function NounModifierLibrary() {
  const { nouns, modifiers, templates, categories, addNoun, updateNoun, addModifier, mapModifierToNoun, pushToast } = useApp();
  const { role } = useAuth();
  const canGovern = role === "reviewer" || role === "admin";
  const [query, setQuery] = useState("");
  const [editing, setEditing] = useState<Noun | null>(null);
  const [showAddNoun, setShowAddNoun] = useState(false);
  const [showAddModifier, setShowAddModifier] = useState(false);
  const [mapTarget, setMapTarget] = useState<Noun | null>(null);

  // Add-noun form state
  const [nName, setNName] = useState("");
  const [nDef, setNDef] = useState("");
  const [nCat, setNCat] = useState(categories[0]?.id ?? "");
  const [nTemplate, setNTemplate] = useState(templates[0]?.id ?? "");

  // Add-modifier form state
  const [mName, setMName] = useState("");
  const [mDef, setMDef] = useState("");
  const [mNounId, setMNounId] = useState("");

  // Map form state
  const [mapModifierId, setMapModifierId] = useState("");

  const rows = useMemo(
    () =>
      nouns.filter(
        (n) =>
          n.name.toLowerCase().includes(query.toLowerCase()) ||
          n.definition.toLowerCase().includes(query.toLowerCase())
      ),
    [nouns, query]
  );

  const categoryName = (id: string) => categories.find((c) => c.id === id)?.path.join(" › ") ?? "—";
  const templateFor = (n: Noun) => templates.find((t) => t.id === n.attributeTemplateId);

  const submitNoun = () => {
    if (!nName.trim() || !nDef.trim()) {
      pushToast({ title: "Noun name and definition are required", tone: "warning" });
      return;
    }
    addNoun({
      name: nName.trim().toUpperCase(),
      definition: nDef.trim(),
      categoryId: nCat,
      modifierIds: [],
      attributeTemplateId: nTemplate,
      status: "Active"
    });
    pushToast({ title: `Noun ${nName.toUpperCase()} added`, tone: "success" });
    setShowAddNoun(false);
    setNName("");
    setNDef("");
  };

  const submitModifier = () => {
    if (!mName.trim()) {
      pushToast({ title: "Modifier name is required", tone: "warning" });
      return;
    }
    const created = addModifier({ name: mName.trim().toUpperCase(), definition: mDef.trim(), status: "Active" });
    if (mNounId) mapModifierToNoun(mNounId, created.id);
    pushToast({ title: `Modifier ${created.name} added`, body: mNounId ? "Mapped to selected noun." : undefined, tone: "success" });
    setShowAddModifier(false);
    setMName("");
    setMDef("");
    setMNounId("");
  };

  const submitMapping = () => {
    if (!mapTarget || !mapModifierId) return;
    mapModifierToNoun(mapTarget.id, mapModifierId);
    pushToast({ title: "Modifier mapped", body: `${modifiers.find((m) => m.id === mapModifierId)?.name} → ${mapTarget.name}`, tone: "success" });
    setMapTarget(null);
    setMapModifierId("");
  };

  const saveEdit = () => {
    if (!editing) return;
    updateNoun(editing);
    pushToast({ title: `Noun ${editing.name} updated`, tone: "success" });
    setEditing(null);
  };

  return (
    <div className="space-y-5">
      <Card>
        <CardHeader
          icon={<Tags className="h-4 w-4" />}
          title="Noun–Modifier Library"
          subtitle={`${nouns.length} nouns · ${modifiers.length} modifiers`}
          action={
            canGovern && (
              <div className="flex gap-2">
                <Button variant="subtle" onClick={() => setShowAddModifier(true)}>
                  <Plus className="h-4 w-4" /> Modifier
                </Button>
                <Button onClick={() => setShowAddNoun(true)}>
                  <Plus className="h-4 w-4" /> Noun
                </Button>
              </div>
            )
          }
        />
        <div className="border-b border-steel-100 px-5 py-3">
          <SearchInput value={query} onChange={setQuery} placeholder="Search nouns…" className="max-w-md" />
        </div>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[860px] text-sm">
            <thead>
              <tr className="border-b border-steel-100 text-left text-[11px] uppercase tracking-wide text-steel-500">
                <th className="px-5 py-2.5 font-semibold">Noun</th>
                <th className="px-5 py-2.5 font-semibold">Definition</th>
                <th className="px-5 py-2.5 font-semibold">Category</th>
                <th className="px-5 py-2.5 font-semibold">Modifiers</th>
                <th className="px-5 py-2.5 font-semibold">Attributes</th>
                <th className="px-5 py-2.5 font-semibold">Status</th>
                <th className="px-5 py-2.5 font-semibold" />
              </tr>
            </thead>
            <tbody>
              {rows.map((n) => {
                const tmpl = templateFor(n);
                return (
                  <tr key={n.id} className="border-b border-steel-50 align-top hover:bg-steel-50">
                    <td className="px-5 py-3 font-bold text-ink-900">{n.name}</td>
                    <td className="max-w-xs px-5 py-3 text-xs text-steel-500">{n.definition}</td>
                    <td className="px-5 py-3 text-xs text-steel-500">{categoryName(n.categoryId)}</td>
                    <td className="px-5 py-3">
                      <div className="flex max-w-xs flex-wrap gap-1">
                        {n.modifierIds.slice(0, 4).map((id) => {
                          const m = modifiers.find((x) => x.id === id);
                          return m ? <Badge key={id}>{m.name}</Badge> : null;
                        })}
                        {n.modifierIds.length > 4 && <Badge tone="info">+{n.modifierIds.length - 4}</Badge>}
                      </div>
                    </td>
                    <td className="px-5 py-3 text-xs font-semibold text-ink-900">{tmpl?.attributes.length ?? 0}</td>
                    <td className="px-5 py-3">
                      <Badge tone={n.status === "Active" ? "success" : "neutral"}>{n.status}</Badge>
                    </td>
                    <td className="px-5 py-3">
                      {canGovern && (
                        <div className="flex justify-end gap-1">
                          <Button variant="ghost" onClick={() => setMapTarget(n)} title="Map modifier">
                            <Link2 className="h-4 w-4" />
                          </Button>
                          <Button variant="ghost" onClick={() => setEditing({ ...n })} title="Edit noun">
                            <Pencil className="h-4 w-4" />
                          </Button>
                        </div>
                      )}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </Card>

      {/* ADD NOUN */}
      <Modal
        open={showAddNoun}
        onClose={() => setShowAddNoun(false)}
        title="Add Noun"
        subtitle="Create a new material noun and assign its template"
        footer={
          <>
            <Button variant="ghost" onClick={() => setShowAddNoun(false)}>
              Cancel
            </Button>
            <Button onClick={submitNoun}>Add Noun</Button>
          </>
        }
      >
        <div className="space-y-4">
          <Field label="Noun Name" required>
            <Input value={nName} onChange={(e) => setNName(e.target.value)} placeholder="e.g. ACTUATOR" />
          </Field>
          <Field label="Definition" required>
            <Textarea rows={2} value={nDef} onChange={(e) => setNDef(e.target.value)} placeholder="What this noun represents…" />
          </Field>
          <Field label="Category">
            <Select value={nCat} onChange={(e) => setNCat(e.target.value)}>
              {categories.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.path.join(" › ")}
                </option>
              ))}
            </Select>
          </Field>
          <Field label="Attribute Template">
            <Select value={nTemplate} onChange={(e) => setNTemplate(e.target.value)}>
              {templates.map((t) => (
                <option key={t.id} value={t.id}>
                  {t.name}
                </option>
              ))}
            </Select>
          </Field>
        </div>
      </Modal>

      {/* ADD MODIFIER */}
      <Modal
        open={showAddModifier}
        onClose={() => setShowAddModifier(false)}
        title="Add Modifier"
        subtitle="Create a modifier and optionally map it to a noun"
        footer={
          <>
            <Button variant="ghost" onClick={() => setShowAddModifier(false)}>
              Cancel
            </Button>
            <Button onClick={submitModifier}>Add Modifier</Button>
          </>
        }
      >
        <div className="space-y-4">
          <Field label="Modifier Name" required>
            <Input value={mName} onChange={(e) => setMName(e.target.value)} placeholder="e.g. MAGNETIC" />
          </Field>
          <Field label="Definition">
            <Textarea rows={2} value={mDef} onChange={(e) => setMDef(e.target.value)} />
          </Field>
          <Field label="Map to Noun (optional)">
            <Select value={mNounId} onChange={(e) => setMNounId(e.target.value)}>
              <option value="">— none —</option>
              {nouns.map((n) => (
                <option key={n.id} value={n.id}>
                  {n.name}
                </option>
              ))}
            </Select>
          </Field>
        </div>
      </Modal>

      {/* MAP MODIFIER */}
      <Modal
        open={Boolean(mapTarget)}
        onClose={() => setMapTarget(null)}
        title={`Map Modifier to ${mapTarget?.name ?? ""}`}
        footer={
          <>
            <Button variant="ghost" onClick={() => setMapTarget(null)}>
              Cancel
            </Button>
            <Button onClick={submitMapping} disabled={!mapModifierId}>
              Map Modifier
            </Button>
          </>
        }
      >
        <Field label="Modifier">
          <Select value={mapModifierId} onChange={(e) => setMapModifierId(e.target.value)}>
            <option value="">Select modifier…</option>
            {modifiers
              .filter((m) => !mapTarget?.modifierIds.includes(m.id))
              .map((m) => (
                <option key={m.id} value={m.id}>
                  {m.name}
                </option>
              ))}
          </Select>
        </Field>
      </Modal>

      {/* EDIT NOUN */}
      <Modal
        open={Boolean(editing)}
        onClose={() => setEditing(null)}
        title={`Edit Noun ${editing?.name ?? ""}`}
        footer={
          <>
            <Button variant="ghost" onClick={() => setEditing(null)}>
              Cancel
            </Button>
            <Button onClick={saveEdit}>Save Changes</Button>
          </>
        }
      >
        {editing && (
          <div className="space-y-4">
            <Field label="Noun Name" required>
              <Input value={editing.name} onChange={(e) => setEditing({ ...editing, name: e.target.value.toUpperCase() })} />
            </Field>
            <Field label="Definition" required>
              <Textarea rows={2} value={editing.definition} onChange={(e) => setEditing({ ...editing, definition: e.target.value })} />
            </Field>
            <Field label="Category">
              <Select value={editing.categoryId} onChange={(e) => setEditing({ ...editing, categoryId: e.target.value })}>
                {categories.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.path.join(" › ")}
                  </option>
                ))}
              </Select>
            </Field>
            <Field label="Attribute Template">
              <Select
                value={editing.attributeTemplateId}
                onChange={(e) => setEditing({ ...editing, attributeTemplateId: e.target.value })}
              >
                {templates.map((t) => (
                  <option key={t.id} value={t.id}>
                    {t.name}
                  </option>
                ))}
              </Select>
            </Field>
            <Field label="Status">
              <Select
                value={editing.status}
                onChange={(e) => setEditing({ ...editing, status: e.target.value as Noun["status"] })}
              >
                <option value="Active">Active</option>
                <option value="Inactive">Inactive</option>
              </Select>
            </Field>
          </div>
        )}
      </Modal>
    </div>
  );
}
