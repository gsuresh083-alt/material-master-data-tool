import { describe, expect, it } from "vitest";
import { parseRawDescription } from "../parser";
import { nouns, modifiers } from "../../data/nounModifier";

const parse = (raw: string) => parseRawDescription(raw, nouns, modifiers);

describe("parseRawDescription", () => {
  it("identifies noun, modifier and manufacturer from the canonical example", () => {
    const r = parse("BEARING SKF 6205 2RS DEEP GROOVE BALL BEARING");
    expect(r.noun).toBe("BEARING");
    expect(r.modifier).toBe("BALL");
    expect(r.manufacturer).toBe("SKF");
    expect(r.model).toBeTruthy();
  });

  it("identifies pump descriptions", () => {
    const r = parse("PUMP CENTRIFUGAL KSB 50 M3/HR WATER");
    expect(r.noun).toBe("PUMP");
    expect(r.modifier).toBe("CENTRIFUGAL");
    expect(r.manufacturer).toBe("KSB");
  });

  it("extracts size with units", () => {
    const r = parse("BOLT HEX M16 80 MM GRADE 8.8");
    expect(r.noun).toBe("BOLT");
    expect(r.modifier).toBe("HEX");
    expect(r.size).toContain("MM");
  });

  it("extracts standards", () => {
    const r = parse("GASKET SPIRAL WOUND 100MM ASTM A182");
    expect(r.standard).toContain("ASTM");
  });

  it("extracts electrical ratings", () => {
    const r = parse("MOTOR AC SIEMENS 7.5 KW 1450 RPM");
    expect(r.noun).toBe("MOTOR");
    expect(r.modifier).toBe("AC");
    expect(r.manufacturer).toBe("SIEMENS");
    expect(r.rating).toBeTruthy();
  });

  it("extracts an explicit part number after P/N marker", () => {
    const r = parse("SEAL MECHANICAL PART NO: ABC-123/45 SHAFT 38MM");
    expect(r.partNumber).toBe("ABC-123/45");
  });

  it("handles lowercase and messy input", () => {
    const r = parse("  bearing   skf 6205-2rs  deep groove ball ");
    expect(r.noun).toBe("BEARING");
    expect(r.manufacturer).toBe("SKF");
  });

  it("returns undefined fields when nothing matches", () => {
    const r = parse("UNKNOWN WIDGET XYZZY");
    expect(r.noun).toBeUndefined();
    expect(r.manufacturer).toBeUndefined();
  });

  it("does not mistake thread sizes for model numbers", () => {
    const r = parse("BOLT HEX M16 80 MM GRADE 8.8");
    expect(r.model).toBeUndefined();
  });

  it("does not mistake IP ratings, rating values, or clearances for models", () => {
    const r = parse("MOTOR AC SIEMENS 7.5 KW 1450 RPM IP55 1LE7 FRAME 132M");
    expect(r.model).not.toBe("IP55");
    expect(r.model).not.toBe("1450");
    expect(r.rating).toBe("7.5 KW");
    const bearing = parse("BEARING BALL C3 CLEARANCE 6205");
    expect(bearing.model).toBe("6205");
  });

  it("matches multi-word and special-character manufacturers", () => {
    expect(parse("GEARBOX HELICAL BOSCH REXROTH 20:1").manufacturer).toBe("BOSCH REXROTH");
    expect(parse("PANEL L&T 415V").manufacturer).toBe("L&T");
    expect(parse("CABLE POLYCAB 3C 50 SQMM").manufacturer).toBe("POLYCAB");
  });

  it("prefers modifiers mapped to the identified noun", () => {
    // GEAR is a modifier of both PUMP and COUPLING; with PUMP present it should bind to PUMP's list
    const r = parse("PUMP GEAR ROTARY 20 M3/HR");
    expect(r.noun).toBe("PUMP");
    expect(r.modifier).toBe("GEAR");
  });

  it("explicit part number wins over detected model", () => {
    const r = parse("BEARING SKF 6205 P/N 991-XYZ-77");
    expect(r.model).toBe("6205");
    expect(r.partNumber).toBe("991-XYZ-77");
  });
});
