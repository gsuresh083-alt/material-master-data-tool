import { describe, expect, it } from "vitest";
import { rowsToTemplates, templatesToRows, type TemplateRow } from "../templateSheet";
import { attributeTemplates } from "../../data/attributeTemplates";
import { nouns, modifiers } from "../../data/nounModifier";

describe("templatesToRows", () => {
  it("emits one row per attribute with template columns repeated", () => {
    const bearing = attributeTemplates.find((t) => t.id === "tmpl-bearing")!;
    const rows = templatesToRows([bearing], nouns, modifiers);
    expect(rows).toHaveLength(bearing.attributes.length);
    expect(rows[0]["Template ID"]).toBe("tmpl-bearing");
    expect(rows[0].Noun).toBe("BEARING");
    expect(rows.every((r) => r["Template Name"] === bearing.name)).toBe(true);
  });

  it("serialises modifier-specific templates with modifier names", () => {
    const oem = attributeTemplates.find((t) => t.id === "tmpl-oem")!;
    const rows = templatesToRows([oem], nouns, modifiers);
    expect(rows[0].Modifiers).toContain("OEM");
  });
});

describe("rowsToTemplates round-trip", () => {
  it("reconstructs every seed template faithfully", () => {
    const rows = templatesToRows(attributeTemplates, nouns, modifiers);
    const result = rowsToTemplates(rows, nouns, modifiers, attributeTemplates);
    expect(result.errors).toEqual([]);
    expect(result.templates).toHaveLength(attributeTemplates.length);
    expect(result.updated).toBe(attributeTemplates.length);
    expect(result.created).toBe(0);

    const roundTrip = result.templates.find((t) => t.id === "tmpl-bearing")!;
    const original = attributeTemplates.find((t) => t.id === "tmpl-bearing")!;
    expect(roundTrip.nounId).toBe(original.nounId);
    expect(roundTrip.attributes.map((a) => a.key)).toEqual(original.attributes.map((a) => a.key));
    expect(roundTrip.attributes.map((a) => a.mandatory)).toEqual(original.attributes.map((a) => a.mandatory));
    expect(roundTrip.attributes.map((a) => a.dataType)).toEqual(original.attributes.map((a) => a.dataType));
  });

  it("preserves modifier-specific template resolution", () => {
    const rows = templatesToRows(attributeTemplates, nouns, modifiers);
    const result = rowsToTemplates(rows, nouns, modifiers, attributeTemplates);
    const oem = result.templates.find((t) => t.id === "tmpl-oem")!;
    const oemMod = modifiers.find((m) => m.name === "OEM")!;
    expect(oem.modifierIds).toContain(oemMod.id);
  });
});

const baseRow = (over: Partial<TemplateRow>): TemplateRow => ({
  "Template ID": "",
  "Template Name": "Actuator Template",
  Noun: "VALVE",
  Modifiers: "",
  UNSPSC: "",
  Status: "Active",
  "Attr Seq": 1,
  "Attribute Label": "Stroke",
  "Attribute Key": "stroke",
  "Data Type": "Number",
  Unit: "MM",
  Mandatory: "Yes",
  "Allowed Values": "",
  "Description Role": "primary",
  "Help Text": "",
  ...over
});

describe("rowsToTemplates validation", () => {
  it("creates a new template when Template ID is blank", () => {
    const result = rowsToTemplates([baseRow({})], nouns, modifiers, attributeTemplates);
    expect(result.errors).toEqual([]);
    expect(result.created).toBe(1);
    expect(result.templates[0].id).toMatch(/^tmpl/);
    expect(result.templates[0].nounId).toBe(nouns.find((n) => n.name === "VALVE")!.id);
  });

  it("errors on an unknown noun", () => {
    const result = rowsToTemplates([baseRow({ Noun: "FLUX CAPACITOR" })], nouns, modifiers, attributeTemplates);
    expect(result.templates).toHaveLength(0);
    expect(result.errors.join(" ")).toMatch(/FLUX CAPACITOR/);
  });

  it("errors when a dropdown has no allowed values", () => {
    const result = rowsToTemplates(
      [baseRow({ "Data Type": "Dropdown", "Allowed Values": "" })],
      nouns,
      modifiers,
      attributeTemplates
    );
    expect(result.errors.join(" ")).toMatch(/Allowed Values/);
  });

  it("errors when a template has no mandatory attribute", () => {
    const result = rowsToTemplates([baseRow({ Mandatory: "No" })], nouns, modifiers, attributeTemplates);
    expect(result.errors.join(" ")).toMatch(/mandatory/i);
  });

  it("parses pipe-separated allowed values", () => {
    const result = rowsToTemplates(
      [baseRow({ "Data Type": "Dropdown", "Allowed Values": "A | B | C" })],
      nouns,
      modifiers,
      attributeTemplates
    );
    expect(result.templates[0].attributes[0].allowedValues).toEqual(["A", "B", "C"]);
  });
});
