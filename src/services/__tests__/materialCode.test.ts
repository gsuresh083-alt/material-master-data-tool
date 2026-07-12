import { describe, expect, it } from "vitest";
import { generateMaterialCode } from "../materialCode";
import { defaultSettings } from "../../data/settings";
import { categories } from "../../data/taxonomy";

describe("generateMaterialCode", () => {
  it("generates MAT-prefixed sequential codes by default", () => {
    expect(generateMaterialCode({ ...defaultSettings, nextSequence: 1 })).toBe("MAT-000001");
    expect(generateMaterialCode({ ...defaultSettings, nextSequence: 42 })).toBe("MAT-000042");
  });

  it("uses category prefixes when configured", () => {
    const settings = { ...defaultSettings, materialCodeFormat: "CATEGORY" as const, nextSequence: 7 };
    const mech = categories.find((c) => c.path[0] === "Mechanical");
    const elec = categories.find((c) => c.path[0] === "Electrical");
    const inst = categories.find((c) => c.path[0] === "Instrumentation");
    expect(generateMaterialCode(settings, mech)).toBe("MEC-000007");
    expect(generateMaterialCode(settings, elec)).toBe("ELE-000007");
    expect(generateMaterialCode(settings, inst)).toBe("INS-000007");
  });

  it("falls back to MAT when category missing in CATEGORY mode", () => {
    const settings = { ...defaultSettings, materialCodeFormat: "CATEGORY" as const, nextSequence: 1 };
    expect(generateMaterialCode(settings, undefined)).toBe("MAT-000001");
  });
});
