import type { Attribute, AttributeTemplate, Category, Modifier, Noun } from "../types";
import { uid } from "../utils/cn";

/**
 * Pure mapping between attribute templates and a flat spreadsheet grid.
 * One row per attribute; template-level columns repeat down the group so the
 * sheet stays human-editable in Excel. These functions have no file / xlsx
 * dependency and are unit tested; the xlsx read/write lives in templateExcel.ts.
 *
 * Import is bulk-load friendly: nouns and modifiers referenced by the sheet but
 * not yet in the system are CREATED (surfaced in the preview), so a full master
 * list loads in one pass instead of requiring every noun to pre-exist.
 */

export const TEMPLATE_COLUMNS = [
  "Template ID",
  "Template Name",
  "Noun",
  "Category",
  "Modifiers",
  "UNSPSC",
  "Status",
  "Attr Seq",
  "Attribute Label",
  "Attribute Key",
  "Data Type",
  "Unit",
  "Mandatory",
  "Allowed Values",
  "Description Role",
  "Help Text"
] as const;

export type TemplateRow = Record<(typeof TEMPLATE_COLUMNS)[number], string | number>;

const DATA_TYPES = ["Text", "Number", "Dropdown", "Boolean", "Date"];
const ROLES = ["primary", "secondary", "manufacturer", "model", "partNumber"];
const DEFAULT_CATEGORY_ID = "cat-general";
const FALLBACK_MODIFIER_NAME = "GENERAL";

const cell = (row: TemplateRow, key: (typeof TEMPLATE_COLUMNS)[number]): string =>
  row[key] === undefined || row[key] === null ? "" : String(row[key]).trim();

const isYes = (value: string) => /^(y|yes|true|1|mandatory|m)$/i.test(value.trim());

const splitList = (value: string): string[] => {
  if (!value.trim()) return [];
  return value
    .split(value.includes("|") ? "|" : ",")
    .map((v) => v.trim())
    .filter(Boolean);
};

// ---------------------------------------------------------------------------
// Templates → rows (export)
// ---------------------------------------------------------------------------
export function templatesToRows(
  templates: AttributeTemplate[],
  nouns: Noun[],
  modifiers: Modifier[],
  categories: Category[] = []
): TemplateRow[] {
  const nounById = new Map(nouns.map((n) => [n.id, n]));
  const modifierName = (id: string) => modifiers.find((m) => m.id === id)?.name ?? id;
  const categoryPath = (id: string) => categories.find((c) => c.id === id)?.path.join(" / ") ?? "";

  const rows: TemplateRow[] = [];
  for (const template of templates) {
    const noun = nounById.get(template.nounId);
    const modifierNames = (template.modifierIds ?? []).map(modifierName).join(" | ");
    const attributes = [...template.attributes].sort((a, b) => a.sequence - b.sequence);
    for (const attribute of attributes) {
      rows.push({
        "Template ID": template.id,
        "Template Name": template.name,
        Noun: noun?.name ?? template.nounId,
        Category: noun ? categoryPath(noun.categoryId) : "",
        Modifiers: modifierNames,
        UNSPSC: template.unspsc ?? "",
        Status: template.status,
        "Attr Seq": attribute.sequence,
        "Attribute Label": attribute.label,
        "Attribute Key": attribute.key,
        "Data Type": attribute.dataType,
        Unit: attribute.unit ?? "",
        Mandatory: attribute.mandatory ? "Yes" : "No",
        "Allowed Values": (attribute.allowedValues ?? []).join(" | "),
        "Description Role": attribute.descriptionRole ?? "",
        "Help Text": attribute.helpText ?? ""
      });
    }
  }
  return rows;
}

// ---------------------------------------------------------------------------
// Rows → templates (import)
// ---------------------------------------------------------------------------
export interface ParsedTemplates {
  templates: AttributeTemplate[];
  newNouns: Noun[];
  updatedNouns: Noun[];
  newModifiers: Modifier[];
  errors: string[];
  created: number;
  updated: number;
}

export function rowsToTemplates(
  rows: TemplateRow[],
  nouns: Noun[],
  modifiers: Modifier[],
  existing: AttributeTemplate[],
  categories: Category[] = []
): ParsedTemplates {
  const errors: string[] = [];

  // Working registries so repeated names within one import reuse the same entity.
  const nounByName = new Map(nouns.map((n) => [n.name.trim().toUpperCase(), { ...n, modifierIds: [...n.modifierIds] }]));
  const modifierByName = new Map(modifiers.map((m) => [m.name.trim().toUpperCase(), m]));
  const existingById = new Map(existing.map((t) => [t.id, t]));
  const existingNounIds = new Set(nouns.map((n) => n.id));

  const categoryByKey = new Map<string, Category>();
  categories.forEach((c) => {
    categoryByKey.set(c.name.trim().toUpperCase(), c);
    categoryByKey.set(c.path.join(" / ").trim().toUpperCase(), c);
    categoryByKey.set(c.path.join(">").trim().toUpperCase(), c);
  });
  const defaultCategoryId = categories.find((c) => c.id === DEFAULT_CATEGORY_ID)?.id ?? categories[0]?.id ?? DEFAULT_CATEGORY_ID;

  const newNouns: Noun[] = [];
  const newModifiers: Modifier[] = [];
  const touchedNounIds = new Set<string>();

  const ensureModifier = (name: string): Modifier => {
    const key = name.trim().toUpperCase();
    const found = modifierByName.get(key);
    if (found) return found;
    const created: Modifier = { id: uid("mod"), name: key, definition: `${key} — imported modifier.`, status: "Active" };
    modifierByName.set(key, created);
    newModifiers.push(created);
    return created;
  };

  // Group rows by a stable key: Template ID if present, else Template Name.
  const groups = new Map<string, TemplateRow[]>();
  const order: string[] = [];
  rows.forEach((row, index) => {
    const id = cell(row, "Template ID");
    const name = cell(row, "Template Name");
    if (!id && !name) {
      if (cell(row, "Attribute Label")) errors.push(`Row ${index + 2}: attribute has no Template ID or Template Name.`);
      return;
    }
    const key = id || `name:${name.toUpperCase()}`;
    if (!groups.has(key)) {
      groups.set(key, []);
      order.push(key);
    }
    groups.get(key)!.push(row);
  });

  const templates: AttributeTemplate[] = [];
  let created = 0;
  let updated = 0;

  for (const key of order) {
    const groupRows = groups.get(key)!;
    const head = groupRows[0];
    const name = cell(head, "Template Name");
    const nounRaw = cell(head, "Noun");
    const label = name || key;

    if (!name) {
      errors.push(`Template "${key}": missing Template Name.`);
      continue;
    }
    if (!nounRaw) {
      errors.push(`Template "${label}": missing Noun.`);
      continue;
    }

    // Resolve or create the noun.
    const nounKey = nounRaw.toUpperCase();
    let noun = nounByName.get(nounKey);
    if (!noun) {
      const catRaw = cell(head, "Category").toUpperCase();
      const categoryId = categoryByKey.get(catRaw)?.id ?? defaultCategoryId;
      noun = {
        id: uid("noun"),
        name: nounKey,
        definition: `${nounKey} — imported material noun.`,
        categoryId,
        modifierIds: [],
        attributeTemplateId: "", // set to the first template that uses this noun
        status: "Active"
      };
      nounByName.set(nounKey, noun);
      newNouns.push(noun);
    }

    const providedId = cell(head, "Template ID");
    const id = providedId || uid("tmpl");
    const isUpdate = existingById.has(id);

    // Resolve / create modifiers for this template.
    const modifierIds: string[] = [];
    for (const modName of splitList(cell(head, "Modifiers"))) {
      modifierIds.push(ensureModifier(modName).id);
    }

    const statusRaw = cell(head, "Status").toLowerCase();
    const status: AttributeTemplate["status"] = statusRaw === "draft" ? "Draft" : "Active";
    const unspsc = cell(head, "UNSPSC") || undefined;

    // Build attributes.
    const seenKeys = new Set<string>();
    const attributes: Attribute[] = [];
    groupRows.forEach((row, i) => {
      const attrLabel = cell(row, "Attribute Label");
      if (!attrLabel) return; // blank attribute line
      let attrKey = cell(row, "Attribute Key") || attrLabel.replace(/[^a-zA-Z0-9]+/g, "").replace(/^(.)/, (c) => c.toLowerCase());
      if (seenKeys.has(attrKey)) {
        errors.push(`Template "${label}": duplicate attribute key "${attrKey}".`);
        attrKey = `${attrKey}${i}`;
      }
      seenKeys.add(attrKey);

      const dataTypeRaw = cell(row, "Data Type") || "Text";
      const dataType = (DATA_TYPES.find((d) => d.toLowerCase() === dataTypeRaw.toLowerCase()) ?? "Text") as Attribute["dataType"];
      const allowedValues = splitList(cell(row, "Allowed Values"));
      if (dataType === "Dropdown" && allowedValues.length === 0) {
        errors.push(`Template "${label}": dropdown "${attrLabel}" has no Allowed Values.`);
      }
      const unit = cell(row, "Unit") || undefined;
      if (dataType === "Number" && !unit) {
        errors.push(`Template "${label}": number attribute "${attrLabel}" has no Unit — use NOS for a plain count.`);
      }
      const roleRaw = cell(row, "Description Role").toLowerCase();
      const descriptionRole = ROLES.find((r) => r.toLowerCase() === roleRaw) as Attribute["descriptionRole"] | undefined;
      const sequence = Number(cell(row, "Attr Seq")) || attributes.length + 1;

      attributes.push({
        id: attrKey,
        key: attrKey,
        label: attrLabel,
        mandatory: isYes(cell(row, "Mandatory")),
        unit,
        dataType,
        allowedValues: allowedValues.length ? allowedValues : undefined,
        sequence,
        descriptionRole,
        helpText: cell(row, "Help Text") || undefined
      });
    });

    if (attributes.length === 0) {
      errors.push(`Template "${label}": no attributes defined.`);
      continue;
    }
    if (!attributes.some((a) => a.mandatory)) {
      errors.push(`Template "${label}": needs at least one mandatory attribute.`);
      continue;
    }

    attributes
      .sort((a, b) => a.sequence - b.sequence)
      .forEach((a, i) => {
        a.sequence = i + 1;
      });

    // Wire the noun: accumulate this template's modifiers, and default the
    // noun's template to the first one that references it.
    modifierIds.forEach((mid) => {
      if (!noun!.modifierIds.includes(mid)) noun!.modifierIds.push(mid);
    });
    if (!noun.attributeTemplateId) noun.attributeTemplateId = id;
    touchedNounIds.add(noun.id);

    templates.push({
      id,
      name,
      nounId: noun.id,
      modifierIds: modifierIds.length ? modifierIds : undefined,
      attributes,
      status,
      unspsc,
      seedRevision: existingById.get(id)?.seedRevision
    });
    if (isUpdate) updated += 1;
    else created += 1;
  }

  // Every noun needs at least one modifier so the wizard's modifier step works.
  // nounByName already contains the new nouns, so iterate it alone (no double-add).
  const fallbackNeeded = [...nounByName.values()].filter(
    (n) => touchedNounIds.has(n.id) && n.modifierIds.length === 0
  );
  if (fallbackNeeded.length) {
    const general = ensureModifier(FALLBACK_MODIFIER_NAME);
    fallbackNeeded.forEach((n) => {
      if (!n.modifierIds.includes(general.id)) n.modifierIds.push(general.id);
    });
  }

  // Existing nouns that gained modifiers or a template during this import.
  const updatedNouns = [...nounByName.values()].filter((n) => touchedNounIds.has(n.id) && existingNounIds.has(n.id));

  return { templates, newNouns, updatedNouns, newModifiers, errors, created, updated };
}
