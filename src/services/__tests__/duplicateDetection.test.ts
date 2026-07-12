import { describe, expect, it } from "vitest";
import { classifyDuplicateScore, findDuplicates, scoreDuplicateCandidate } from "../duplicateDetection";
import type { Material } from "../../types";

const base: Material = {
  id: "mat-x",
  code: "MAT-000999",
  shortDescription: "BEARING, BALL, DEEP GROOVE, 25 MM, 52 MM, 15 MM",
  longDescription: "NOUN: BEARING; MODIFIER: BALL; BORE DIAMETER: 25 MM; OD: 52 MM",
  categoryId: "cat-bearing",
  categoryPath: ["Mechanical", "Bearings"],
  nounId: "noun-bearing",
  noun: "BEARING",
  modifierId: "mod-ball",
  modifier: "BALL",
  manufacturer: "SKF",
  model: "6205-2RS",
  partNumber: "PN-12345",
  specifications: { boreDiameter: 25, outsideDiameter: 52, width: 15 },
  plant: "Blast Furnace",
  industry: "Integrated Steel Plants",
  completenessScore: 90,
  duplicateRisk: 10,
  status: "Active",
  createdAt: "2026-01-01T00:00:00.000Z"
};

describe("classifyDuplicateScore", () => {
  it("maps bands per spec: 90+/75+/50+/below", () => {
    expect(classifyDuplicateScore(95)).toBe("Probable Duplicate");
    expect(classifyDuplicateScore(90)).toBe("Probable Duplicate");
    expect(classifyDuplicateScore(89)).toBe("High Similarity");
    expect(classifyDuplicateScore(75)).toBe("High Similarity");
    expect(classifyDuplicateScore(74)).toBe("Possible Similar Material");
    expect(classifyDuplicateScore(50)).toBe("Possible Similar Material");
    expect(classifyDuplicateScore(49)).toBe("Low Similarity");
  });
});

describe("scoreDuplicateCandidate weights", () => {
  it("an identical material scores 100 (40+25+15+15+5)", () => {
    const r = scoreDuplicateCandidate(base, base);
    expect(r.breakdown.partNumber).toBe(40);
    expect(r.breakdown.manufacturerModel).toBe(25);
    expect(r.breakdown.nounModifier).toBe(15);
    expect(r.breakdown.attributes).toBe(15);
    expect(r.breakdown.description).toBe(5);
    expect(r.score).toBe(100);
    expect(r.classification).toBe("Probable Duplicate");
  });

  it("exact part number alone contributes 40", () => {
    const r = scoreDuplicateCandidate(
      { partNumber: "PN-12345", specifications: {} },
      { ...base, manufacturer: "FAG", model: "X", noun: "MOTOR", modifier: "AC", specifications: { a: "1" } }
    );
    expect(r.breakdown.partNumber).toBe(40);
    expect(r.breakdown.manufacturerModel).toBe(0);
    expect(r.breakdown.nounModifier).toBe(0);
  });

  it("manufacturer+model requires both to match", () => {
    const both = scoreDuplicateCandidate({ manufacturer: "SKF", model: "6205-2RS", specifications: {} }, base);
    const onlyMfr = scoreDuplicateCandidate({ manufacturer: "SKF", model: "OTHER", specifications: {} }, base);
    expect(both.breakdown.manufacturerModel).toBe(25);
    expect(onlyMfr.breakdown.manufacturerModel).toBe(0);
  });

  it("noun-only match scores partial (8), noun+modifier full (15)", () => {
    const nounOnly = scoreDuplicateCandidate({ noun: "BEARING", modifier: "ROLLER", specifications: {} }, base);
    const full = scoreDuplicateCandidate({ noun: "BEARING", modifier: "BALL", specifications: {} }, base);
    expect(nounOnly.breakdown.nounModifier).toBe(8);
    expect(full.breakdown.nounModifier).toBe(15);
  });

  it("a completely different material scores low", () => {
    const r = scoreDuplicateCandidate(
      { noun: "CABLE", modifier: "ARMOURED", manufacturer: "POLYCAB", partNumber: "ZZ-1", specifications: { cores: 4 }, shortDescription: "CABLE ARMOURED 4C" },
      base
    );
    expect(r.score).toBeLessThan(50);
    expect(r.classification).toBe("Low Similarity");
  });
});

describe("findDuplicates", () => {
  it("sorts by score descending and honours limit", () => {
    const catalogue = [
      { ...base, id: "a", code: "A", partNumber: "OTHER-1" },
      { ...base, id: "b", code: "B" }, // exact match on everything
      { ...base, id: "c", code: "C", manufacturer: "FAG", partNumber: "OTHER-2" }
    ];
    const results = findDuplicates(base, catalogue, 2);
    expect(results).toHaveLength(2);
    expect(results[0].material.code).toBe("B");
    expect(results[0].score).toBeGreaterThanOrEqual(results[1].score);
  });
});
