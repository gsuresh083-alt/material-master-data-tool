import { describe, expect, it } from "vitest";
import {
  calculateCompleteness,
  generateLongDescription,
  generateShortDescription,
  getMissingMandatoryAttributes
} from "../descriptionEngine";
import { nouns, modifierById } from "../../data/nounModifier";
import { attributeTemplates } from "../../data/attributeTemplates";
import { defaultSettings } from "../../data/settings";
import type { MaterialSpecification } from "../../types";

const bearingNoun = nouns.find((n) => n.name === "BEARING")!;
const ballModifier = modifierById("mod-ball")!;
const bearingTemplate = attributeTemplates.find((t) => t.id === bearingNoun.attributeTemplateId)!;

const fullSpecs: MaterialSpecification = {
  bearingType: "DEEP GROOVE",
  boreDiameter: 25,
  outsideDiameter: 52,
  width: 15,
  sealType: "2RS",
  manufacturer: "SKF",
  model: "6205-2RS",
  partNumber: "6205-2RS-C3"
};

describe("generateShortDescription", () => {
  it("follows NOUN, MODIFIER, ATTRIBUTE… format with comma separator", () => {
    const short = generateShortDescription(bearingNoun, ballModifier, bearingTemplate, fullSpecs, defaultSettings);
    expect(short.startsWith("BEARING, BALL")).toBe(true);
    expect(short).toContain("25 MM");
    expect(short).toContain("52 MM");
  });

  it("respects maxShortLength", () => {
    const short = generateShortDescription(bearingNoun, ballModifier, bearingTemplate, fullSpecs, {
      ...defaultSettings,
      descriptionRule: { ...defaultSettings.descriptionRule, maxShortLength: 30 }
    });
    expect(short.length).toBeLessThanOrEqual(30);
  });

  it("excludes manufacturer when the rule disables it", () => {
    const short = generateShortDescription(bearingNoun, ballModifier, bearingTemplate, fullSpecs, {
      ...defaultSettings,
      descriptionRule: { ...defaultSettings.descriptionRule, includeManufacturer: false, includeModel: false }
    });
    expect(short).not.toContain("SKF");
    expect(short).not.toContain("6205-2RS");
  });

  it("returns empty string when noun/modifier/template missing", () => {
    expect(generateShortDescription(undefined, ballModifier, bearingTemplate, fullSpecs, defaultSettings)).toBe("");
  });
});

describe("generateLongDescription", () => {
  it("follows NOUN: X; MODIFIER: Y; … format", () => {
    const long = generateLongDescription(bearingNoun, ballModifier, bearingTemplate, fullSpecs, defaultSettings);
    expect(long.startsWith("NOUN: BEARING; MODIFIER: BALL;")).toBe(true);
    expect(long).toContain("BORE DIAMETER: 25 MM");
    // Abbreviation dictionary applies: OUTSIDE DIAMETER → OD, MANUFACTURER → MFR
    expect(long).toContain("OD: 52 MM");
    expect(long).toContain("MFR: SKF");
  });

  it("skips attributes without values", () => {
    const long = generateLongDescription(bearingNoun, ballModifier, bearingTemplate, { boreDiameter: 25 }, defaultSettings);
    expect(long).toContain("BORE DIAMETER");
    expect(long).not.toContain("SEAL TYPE");
  });
});

describe("mandatory validation & completeness", () => {
  it("reports all mandatory attributes when specs are empty", () => {
    const missing = getMissingMandatoryAttributes(bearingTemplate, {});
    const labels = missing.map((a) => a.label);
    expect(labels).toContain("Bearing Type");
    expect(labels).toContain("Bore Diameter");
    expect(labels).toContain("Outside Diameter");
    expect(labels).toContain("Width");
  });

  it("reports none when all mandatory attributes are filled", () => {
    expect(getMissingMandatoryAttributes(bearingTemplate, fullSpecs)).toHaveLength(0);
  });

  it("completeness is 0 for empty specs and 100 for full specs", () => {
    expect(calculateCompleteness(bearingTemplate, {})).toBe(0);
    const all = Object.fromEntries(bearingTemplate.attributes.map((a) => [a.key, "X"]));
    expect(calculateCompleteness(bearingTemplate, all)).toBe(100);
  });

  it("completeness is 0 when template is undefined", () => {
    expect(calculateCompleteness(undefined, fullSpecs)).toBe(0);
  });
});
