import type { AttributeTemplate, Modifier, Noun } from "../types";
import {
  TEMPLATE_COLUMNS,
  templatesToRows,
  rowsToTemplates,
  type ParsedTemplates,
  type TemplateRow
} from "./templateSheet";

/**
 * Excel (.xlsx) read/write for attribute templates. SheetJS is loaded on demand
 * so it never weighs down the initial app bundle — only when a governance user
 * actually exports or imports.
 */

const SHEET_NAME = "Templates";

export async function exportTemplatesToExcel(
  templates: AttributeTemplate[],
  nouns: Noun[],
  modifiers: Modifier[],
  fileName = "Material-Templates.xlsx"
): Promise<void> {
  const XLSX = await import("xlsx");
  const rows = templatesToRows(templates, nouns, modifiers);

  const worksheet = XLSX.utils.json_to_sheet(rows, { header: [...TEMPLATE_COLUMNS] });
  // Reasonable column widths for readability in Excel.
  worksheet["!cols"] = [
    { wch: 16 }, { wch: 30 }, { wch: 16 }, { wch: 24 }, { wch: 12 }, { wch: 9 },
    { wch: 8 }, { wch: 26 }, { wch: 20 }, { wch: 12 }, { wch: 8 }, { wch: 11 },
    { wch: 40 }, { wch: 16 }, { wch: 44 }
  ];

  // A short reference sheet listing valid nouns / modifiers to guide editing.
  const reference = [
    ["VALID NOUNS"],
    ...nouns.map((n) => [n.name]),
    [""],
    ["VALID MODIFIERS"],
    ...modifiers.map((m) => [m.name])
  ];
  const refSheet = XLSX.utils.aoa_to_sheet(reference);
  refSheet["!cols"] = [{ wch: 28 }];

  const workbook = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(workbook, worksheet, SHEET_NAME);
  XLSX.utils.book_append_sheet(workbook, refSheet, "Reference");
  XLSX.writeFile(workbook, fileName);
}

export async function importTemplatesFromExcel(
  file: File,
  nouns: Noun[],
  modifiers: Modifier[],
  existing: AttributeTemplate[]
): Promise<ParsedTemplates> {
  const XLSX = await import("xlsx");
  const buffer = await file.arrayBuffer();
  const workbook = XLSX.read(buffer, { type: "array" });

  const sheetName = workbook.SheetNames.includes(SHEET_NAME) ? SHEET_NAME : workbook.SheetNames[0];
  const sheet = workbook.Sheets[sheetName];
  if (!sheet) {
    return { templates: [], errors: ["No worksheet found in the file."], created: 0, updated: 0 };
  }

  const rows = XLSX.utils.sheet_to_json<TemplateRow>(sheet, { defval: "" });
  return rowsToTemplates(rows, nouns, modifiers, existing);
}
