import type { Attribute, AttributeTemplate, Modifier, Noun } from "../types";
import { uid } from "../utils/cn";

/**
 * Pure mapping between attribute templates and a flat spreadsheet grid.
 * One row per attribute; template-level columns repeat down the group so the
 * sheet stays human-editable in Excel. These functions have no file / xlsx
 * dependency and are unit tested; the xlsx read/write lives in templateExcel.ts.
 */

export const TEMPLATE_COLUMNS = [
  "Template ID",
  "Template Name",
  "Noun",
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

const cell = (row: TemplateRow, key: (typeof TEMPLATE_COLUMNS)[number]): string =>
  row[key] === undefined || row[key] === null ? "" : String(row[key]).trim();

const isYes = (value: string) => /^(y|yes|true|1|mandatory|m)$/i.test(value.trim());

// ---------------------------------------------------------------------------
// Templates → rows (export)
// ---------------------------------------------------------------------------
export function templatesToRows(templates: AttributeTemplate[], nouns: Noun[], modifiers: Modifier[]): TemplateRow[] {
  const nounName = (id: string) => nouns.find((n) => n.id === id)?.name ?? id;
  const modifierName = (id: string) => modifiers.find((m) => m.id === id)?.name ?? id;

  const rows: TemplateRow[] = [];
  for (const template of templates) {
    const modifierNames = (template.modifierIds ?? []).map(modifierName).join(" | ");
    const attributes = [...template.attributes].sort((a, b) => a.sequence - b.sequence);
    for (const attribute of attributes) {
      rows.push({
        "Template ID": template.id,
        "Template Name": template.name,
        Noun: nounName(template.nounId),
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
  errors: string[];
  created: number;
  updated: number;
}

const splitList = (value: string): string[] => {
  if (!value.trim()) return [];
  return value
    .split(value.includes("|") ? "|" : ",")
    .map((v) => v.trim())
    .filter(Boolean);
};

export function rowsToTemplates(
  rows: TemplateRow[],
  nouns: Noun[],
  modifiers: Modifier[],
  existing: AttributeTemplate[]
): ParsedTemplates {
  const errors: string[] = [];
  const nounByName = new Map(nouns.map((n) => [n.name.trim().toUpperCase(), n]));
  const modifierByName = new Map(modifiers.map((m) => [m.name.trim().toUpperCase(), m]));
  const existingById = new Map(existing.map((t) => [t.id, t]));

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
    const noun = nounByName.get(nounRaw.toUpperCase());
    const label = name || key;

    if (!name) {
      errors.push(`Template "${key}": missing Template Name.`);
      continue;
    }
    if (!noun) {
      errors.push(`Template "${label}": noun "${nounRaw}" does not exist. Create the noun first, or fix the spelling.`);
      continue;
    }

    const providedId = cell(head, "Template ID");
    const id = providedId || uid("tmpl");
    const isUpdate = existingById.has(id);

    // Resolve modifiers (optional — only for modifier-specific templates).
    const modifierIds: string[] = [];
    for (const modName of splitList(cell(head, "Modifiers"))) {
      const modifier = modifierByName.get(modName.toUpperCase());
      if (!modifier) errors.push(`Template "${label}": modifier "${modName}" does not exist.`);
      else modifierIds.push(modifier.id);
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
      const roleRaw = cell(row, "Description Role").toLowerCase();
      const descriptionRole = ROLES.find((r) => r.toLowerCase() === roleRaw) as Attribute["descriptionRole"] | undefined;
      const seqRaw = cell(row, "Attr Seq");
      const sequence = Number(seqRaw) || attributes.length + 1;

      attributes.push({
        id: attrKey,
        key: attrKey,
        label: attrLabel,
        mandatory: isYes(cell(row, "Mandatory")),
        unit: cell(row, "Unit") || undefined,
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

    // Normalise sequences to 1..n in the order given.
    attributes
      .sort((a, b) => a.sequence - b.sequence)
      .forEach((a, i) => {
        a.sequence = i + 1;
      });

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

  return { templates, errors, created, updated };
}
