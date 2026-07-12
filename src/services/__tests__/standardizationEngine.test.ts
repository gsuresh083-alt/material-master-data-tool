import { describe, expect, it } from "vitest";
import {
  cleanSpecialCharacters,
  descriptionSimilarity,
  formatSpecificationValue,
  jaccardSimilarity,
  levenshteinSimilarity,
  normalizeWhitespace,
  standardizeText
} from "../standardizationEngine";

describe("normalizeWhitespace", () => {
  it("collapses runs of whitespace and trims", () => {
    expect(normalizeWhitespace("  BEARING   BALL \t 25MM  ")).toBe("BEARING BALL 25MM");
  });
});

describe("cleanSpecialCharacters", () => {
  it("removes disallowed characters but keeps structural punctuation", () => {
    expect(cleanSpecialCharacters("BEARING, BALL; 25MM @!*")).toContain(",");
    expect(cleanSpecialCharacters("BEARING, BALL; 25MM @!*")).toContain(";");
    expect(cleanSpecialCharacters("A@B!C*D")).not.toMatch(/[@!*]/);
  });

  it("keeps part-number characters . / # : + -", () => {
    expect(cleanSpecialCharacters("PN-10.5/A#B:C+D")).toBe("PN-10.5/A#B:C+D");
  });

  it("keeps ampersand for manufacturer names like L&T", () => {
    expect(cleanSpecialCharacters("L&T")).toBe("L&T");
  });
});

describe("standardizeText", () => {
  it("uppercases by default", () => {
    expect(standardizeText("bearing ball")).toBe("BEARING BALL");
  });

  it("standardizes units: millimeter/millimetre/mm → MM", () => {
    expect(standardizeText("25 millimeter")).toBe("25 MM");
    expect(standardizeText("25 millimetre")).toBe("25 MM");
    expect(standardizeText("25 mm")).toBe("25 MM");
  });

  it("standardizes kilowatt → KW, volt → V, inches → IN", () => {
    expect(standardizeText("7.5 kilowatt")).toBe("7.5 KW");
    expect(standardizeText("415 volt")).toBe("415 V");
    expect(standardizeText("2 inches")).toBe("2 IN");
  });

  it("applies abbreviation dictionary", () => {
    expect(standardizeText("stainless steel")).toBe("SS");
    expect(standardizeText("outside diameter")).toBe("OD");
    expect(standardizeText("inside diameter")).toBe("ID");
    expect(standardizeText("manufacturer")).toBe("MFR");
    expect(standardizeText("part number")).toBe("PART NO");
  });

  it("removes duplicate spaces", () => {
    expect(standardizeText("BEARING    BALL")).toBe("BEARING BALL");
  });
});

describe("formatSpecificationValue", () => {
  it("appends unit when missing", () => {
    expect(formatSpecificationValue(25, "MM")).toBe("25 MM");
  });

  it("does not double-append unit", () => {
    expect(formatSpecificationValue("25 MM", "MM")).toBe("25 MM");
  });

  it("returns empty string for empty values", () => {
    expect(formatSpecificationValue("", "MM")).toBe("");
    expect(formatSpecificationValue(undefined, "MM")).toBe("");
    expect(formatSpecificationValue(null, "MM")).toBe("");
  });
});

describe("similarity", () => {
  it("identical strings score 100", () => {
    expect(descriptionSimilarity("BEARING BALL 25MM", "BEARING BALL 25MM")).toBe(100);
  });

  it("disjoint strings score near 0", () => {
    expect(jaccardSimilarity("BEARING BALL", "CABLE COPPER")).toBe(0);
    expect(descriptionSimilarity("BEARING", "ZZZZZZZ")).toBeLessThan(20);
  });

  it("partial overlap scores in between", () => {
    const score = descriptionSimilarity("BEARING BALL DEEP GROOVE 25MM", "BEARING BALL DEEP GROOVE 30MM");
    expect(score).toBeGreaterThan(50);
    expect(score).toBeLessThan(100);
  });

  it("levenshtein similarity of equal strings is 1", () => {
    expect(levenshteinSimilarity("PUMP", "PUMP")).toBe(1);
  });
});
