import { describe, expect, it } from "vitest";
import { generateLongDescription, generateShortDescription, getMissingMandatoryAttributes, resolveTemplate } from "../descriptionEngine";
import { nouns, modifiers, modifierById } from "../../data/nounModifier";
import { attributeTemplates } from "../../data/attributeTemplates";
import { defaultSettings } from "../../data/settings";

const spare = nouns.find((n) => n.name === "SPARE")!;
const bearing = nouns.find((n) => n.name === "BEARING")!;
const oemMod = modifiers.find((m) => m.name === "OEM")!;
const apdMod = modifiers.find((m) => m.name === "AS PER DRAWING")!;

describe("resolveTemplate", () => {
  it("SPARE + OEM resolves to the OEM Spare Template", () => {
    expect(resolveTemplate(spare, oemMod.id, attributeTemplates)?.id).toBe("tmpl-oem");
  });

  it("SPARE + AS PER DRAWING resolves to the As Per Drawing Template", () => {
    expect(resolveTemplate(spare, apdMod.id, attributeTemplates)?.id).toBe("tmpl-apd");
  });

  it("SPARE without a modifier falls back to the noun default", () => {
    expect(resolveTemplate(spare, undefined, attributeTemplates)?.id).toBe(spare.attributeTemplateId);
  });

  it("ordinary nouns keep their default template regardless of modifier", () => {
    expect(resolveTemplate(bearing, "mod-ball", attributeTemplates)?.id).toBe("tmpl-bearing");
  });

  it("returns undefined without a noun", () => {
    expect(resolveTemplate(undefined, oemMod.id, attributeTemplates)).toBeUndefined();
  });
});

describe("OEM Spare Template", () => {
  const template = attributeTemplates.find((t) => t.id === "tmpl-oem")!;

  it("mandates item name, equipment, model, OEM and part number", () => {
    const missing = getMissingMandatoryAttributes(template, {}).map((a) => a.key);
    expect(missing).toEqual(["itemName", "equipmentName", "equipmentModel", "manufacturer", "partNumber"]);
  });

  it("item name is a dropdown with the curated spare list", () => {
    const itemName = template.attributes.find((a) => a.key === "itemName")!;
    expect(itemName.dataType).toBe("Dropdown");
    expect(itemName.allowedValues).toContain("IMPELLER");
    expect(itemName.allowedValues).toContain("SEAL KIT");
    expect(itemName.allowedValues).toContain("OTHER");
  });

  it("generates an OEM-style description led by the item name", () => {
    const specs = {
      itemName: "IMPELLER",
      equipmentName: "SLURRY PUMP",
      equipmentModel: "KSB LCC 150",
      manufacturer: "KSB",
      partNumber: "452.0704-901"
    };
    const short = generateShortDescription(spare, oemMod, template, specs, defaultSettings);
    expect(short.startsWith("SPARE, OEM, IMPELLER")).toBe(true);
    expect(short).toContain("SLURRY PUMP");
    expect(short).toContain("452.0704-901");
    const long = generateLongDescription(spare, oemMod, template, specs, defaultSettings);
    expect(long).toContain("NOUN: SPARE; MODIFIER: OEM; ITEM NAME: IMPELLER");
    expect(long).toContain("MFR");
    expect(long).toContain("KSB");
  });
});

describe("As Per Drawing Template", () => {
  const template = attributeTemplates.find((t) => t.id === "tmpl-apd")!;

  it("mandates item name, drawing number and revision", () => {
    const missing = getMissingMandatoryAttributes(template, {}).map((a) => a.key);
    expect(missing).toEqual(["itemName", "drawingNumber", "revision"]);
  });

  it("item name is a dropdown sharing the curated spare list", () => {
    const itemName = template.attributes.find((a) => a.key === "itemName")!;
    expect(itemName.dataType).toBe("Dropdown");
    expect(itemName.allowedValues).toContain("WEAR PLATE");
  });

  it("generates a drawing-led description starting with the item name", () => {
    const specs = {
      itemName: "GEAR",
      drawingNumber: "DRG-4521-A",
      revision: "R3",
      itemNumber: "POS 12",
      materialOfConstruction: "EN19"
    };
    const short = generateShortDescription(spare, apdMod, template, specs, defaultSettings);
    expect(short.startsWith("SPARE, AS PER DRAWING, GEAR, DRG-4521-A")).toBe(true);
    const long = generateLongDescription(spare, apdMod, template, specs, defaultSettings);
    expect(long).toContain("ITEM NAME: GEAR");
    expect(long).toContain("DRAWING NO: DRG-4521-A");
    expect(long).toContain("DRAWING REVISION: R3");
  });
});

describe("SPARE noun wiring", () => {
  it("maps exactly the OEM and AS PER DRAWING modifiers", () => {
    const names = spare.modifierIds.map((id) => modifierById(id)?.name);
    expect(names).toEqual(["OEM", "AS PER DRAWING"]);
  });
});
