import { describe, expect, it } from "vitest";
import { rowsToTemplates, templatesToRows, type TemplateRow } from "../templateSheet";
import { attributeTemplates } from "../../data/attributeTemplates";
import { nouns, modifiers } from "../../data/nounModifier";
import { categories } from "../../data/taxonomy";

describe("templatesToRows", () => {
  it("emits one row per attribute with template columns repeated", () => {
    const bearing = attributeTemplates.find((t) => t.id === "tmpl-bearing")!;
    const rows = templatesToRows([bearing], nouns, modifiers, categories);
    expect(rows).toHaveLength(bearing.attributes.length);
    expect(rows[0]["Template ID"]).toBe("tmpl-bearing");
    expect(rows[0].Noun).toBe("BEARING");
    expect(rows[0].Category).toContain("Bearings");
    expect(rows.every((r) => r["Template Name"] === bearing.name)).toBe(true);
  });

  it("serialises modifier-specific templates with modifier names", () => {
    const oem = attributeTemplates.find((t) => t.id === "tmpl-oem")!;
    const rows = templatesToRows([oem], nouns, modifiers, categories);
    expect(rows[0].Modifiers).toContain("OEM");
  });
});

describe("rowsToTemplates round-trip", () => {
  it("reconstructs every seed template faithfully with no new entities", () => {
    const rows = templatesToRows(attributeTemplates, nouns, modifiers, categories);
    const result = rowsToTemplates(rows, nouns, modifiers, attributeTemplates, categories);
    expect(result.errors).toEqual([]);
    expect(result.templates).toHaveLength(attributeTemplates.length);
    expect(result.updated).toBe(attributeTemplates.length);
    expect(result.created).toBe(0);
    expect(result.newNouns).toHaveLength(0);
    expect(result.newModifiers).toHaveLength(0);

    const roundTrip = result.templates.find((t) => t.id === "tmpl-bearing")!;
    const original = attributeTemplates.find((t) => t.id === "tmpl-bearing")!;
    expect(roundTrip.nounId).toBe(original.nounId);
    expect(roundTrip.attributes.map((a) => a.key)).toEqual(original.attributes.map((a) => a.key));
    expect(roundTrip.attributes.map((a) => a.mandatory)).toEqual(original.attributes.map((a) => a.mandatory));
    expect(roundTrip.attributes.map((a) => a.dataType)).toEqual(original.attributes.map((a) => a.dataType));
  });

  it("does not mutate the source nouns' modifier lists", () => {
    const bearing = nouns.find((n) => n.name === "BEARING")!;
    const before = [...bearing.modifierIds];
    const rows = templatesToRows(attributeTemplates, nouns, modifiers, categories);
    rowsToTemplates(rows, nouns, modifiers, attributeTemplates, categories);
    expect(bearing.modifierIds).toEqual(before);
  });
});

const baseRow = (over: Partial<TemplateRow>): TemplateRow => ({
  "Template ID": "",
  "Template Name": "Actuator Template",
  Noun: "VALVE",
  Category: "",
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

describe("rowsToTemplates validation & auto-create", () => {
  it("creates a new template when Template ID is blank", () => {
    const result = rowsToTemplates([baseRow({})], nouns, modifiers, attributeTemplates, categories);
    expect(result.errors).toEqual([]);
    expect(result.created).toBe(1);
    expect(result.templates[0].id).toMatch(/^tmpl/);
    expect(result.templates[0].nounId).toBe(nouns.find((n) => n.name === "VALVE")!.id);
  });

  it("auto-creates a missing noun instead of erroring, with default category", () => {
    const result = rowsToTemplates(
      [baseRow({ "Template Name": "Abrasive Wheel Template", Noun: "ABRASIVE", Modifiers: "WHEEL" })],
      nouns,
      modifiers,
      attributeTemplates,
      categories
    );
    expect(result.errors).toEqual([]);
    expect(result.newNouns).toHaveLength(1);
    expect(result.newNouns[0].name).toBe("ABRASIVE");
    expect(result.newNouns[0].categoryId).toBe("cat-general");
    // its new template is wired to the new noun and the new modifier
    expect(result.templates[0].nounId).toBe(result.newNouns[0].id);
    expect(result.newModifiers.map((m) => m.name)).toContain("WHEEL");
    // noun's default template + modifier are set so the wizard works
    expect(result.newNouns[0].attributeTemplateId).toBe(result.templates[0].id);
    expect(result.newNouns[0].modifierIds.length).toBeGreaterThan(0);
  });

  it("groups multiple modifier-specific templates under one new noun", () => {
    const mk = (name: string, mod: string): TemplateRow =>
      baseRow({ "Template Name": name, Noun: "ABRASIVE", Modifiers: mod, "Attribute Label": "Grit", "Attribute Key": "grit", "Data Type": "Text" });
    const result = rowsToTemplates(
      [mk("Abrasive Sheet", "SHEET"), mk("Abrasive Stone", "STONE"), mk("Abrasive Wheel", "WHEEL")],
      nouns,
      modifiers,
      attributeTemplates,
      categories
    );
    expect(result.errors).toEqual([]);
    expect(result.newNouns).toHaveLength(1);
    expect(result.newNouns[0].modifierIds).toHaveLength(3);
    expect(result.templates).toHaveLength(3);
    expect(result.newModifiers.map((m) => m.name).sort()).toEqual(["SHEET", "STONE", "WHEEL"]);
  });

  it("assigns a fallback modifier when a new noun has no modifiers", () => {
    const result = rowsToTemplates(
      [baseRow({ "Template Name": "Absorbent Template", Noun: "ABSORBENT", Modifiers: "" })],
      nouns,
      modifiers,
      attributeTemplates,
      categories
    );
    expect(result.newNouns[0].modifierIds.length).toBeGreaterThan(0);
    expect(result.newModifiers.map((m) => m.name)).toContain("GENERAL");
  });

  it("adds the fallback modifier exactly once (no duplicate GENERAL)", () => {
    const result = rowsToTemplates(
      [baseRow({ "Template Name": "Widget Template", Noun: "WIDGET", Modifiers: "" })],
      nouns,
      modifiers,
      attributeTemplates,
      categories
    );
    expect(result.newNouns[0].modifierIds).toHaveLength(1);
    expect(result.newModifiers.filter((m) => m.name === "GENERAL")).toHaveLength(1);
  });

  it("resolves a Category column to an existing category", () => {
    const result = rowsToTemplates(
      [baseRow({ "Template Name": "Motor Brush Template", Noun: "BRUSH", Category: "Electrical", Modifiers: "CARBON" })],
      nouns,
      modifiers,
      attributeTemplates,
      categories
    );
    expect(result.newNouns[0].categoryId).toBe("cat-elect");
  });

  it("errors when a Number attribute has no unit", () => {
    const result = rowsToTemplates(
      [baseRow({ "Data Type": "Number", Unit: "" })],
      nouns,
      modifiers,
      attributeTemplates,
      categories
    );
    expect(result.errors.join(" ")).toMatch(/no Unit/);
  });

  it("accepts NOS as a valid unit for a count attribute", () => {
    const result = rowsToTemplates(
      [baseRow({ "Data Type": "Number", Unit: "NOS", "Attribute Label": "Number of Poles" })],
      nouns,
      modifiers,
      attributeTemplates,
      categories
    );
    expect(result.errors).toEqual([]);
    expect(result.templates[0].attributes[0].unit).toBe("NOS");
  });

  it("still errors when a dropdown has no allowed values", () => {
    const result = rowsToTemplates(
      [baseRow({ "Data Type": "Dropdown", "Allowed Values": "" })],
      nouns,
      modifiers,
      attributeTemplates,
      categories
    );
    expect(result.errors.join(" ")).toMatch(/Allowed Values/);
  });

  it("still errors when a template has no mandatory attribute", () => {
    const result = rowsToTemplates([baseRow({ Mandatory: "No" })], nouns, modifiers, attributeTemplates, categories);
    expect(result.errors.join(" ")).toMatch(/mandatory/i);
  });

  it("parses pipe-separated allowed values", () => {
    const result = rowsToTemplates(
      [baseRow({ "Data Type": "Dropdown", "Allowed Values": "A | B | C" })],
      nouns,
      modifiers,
      attributeTemplates,
      categories
    );
    expect(result.templates[0].attributes[0].allowedValues).toEqual(["A", "B", "C"]);
  });
});
