import type { AppSettings, StandardizationRule } from "../types";

export const defaultSettings: AppSettings = {
  descriptionRule: {
    separator: ", ",
    maxShortLength: 80,
    uppercase: true,
    includeManufacturer: true,
    includeModel: true,
    attributeSequence: ["primary", "secondary", "manufacturer", "model", "partNumber"],
    unitFormatting: true
  },
  materialCodeFormat: "MAT",
  nextSequence: 121
};

export const standardizationRules: StandardizationRule[] = [
  { from: "millimeter", to: "MM", type: "unit" },
  { from: "millimetre", to: "MM", type: "unit" },
  { from: "mm", to: "MM", type: "unit" },
  { from: "kilowatt", to: "KW", type: "unit" },
  { from: "kw", to: "KW", type: "unit" },
  { from: "volt", to: "V", type: "unit" },
  { from: "inches", to: "IN", type: "unit" },
  { from: "inch", to: "IN", type: "unit" },
  { from: "stainless steel", to: "SS", type: "abbreviation" },
  { from: "outside diameter", to: "OD", type: "abbreviation" },
  { from: "inside diameter", to: "ID", type: "abbreviation" },
  { from: "manufacturer", to: "MFR", type: "abbreviation" },
  { from: "part number", to: "PART NO", type: "abbreviation" },
  { from: "number", to: "NO", type: "abbreviation" }
];
