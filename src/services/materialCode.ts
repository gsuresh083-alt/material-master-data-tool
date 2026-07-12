import type { AppSettings, Category } from "../types";

const categoryPrefix = (category?: Category) => {
  if (!category) return "MAT";
  const root = category.path[0] ?? "MAT";
  const lookup: Record<string, string> = {
    Mechanical: "MEC",
    Electrical: "ELE",
    Instrumentation: "INS",
    Automation: "AUT",
    Hydraulics: "HYD",
    Pneumatics: "PNE",
    Refractory: "REF",
    "Mining Equipment": "MIN",
    "Heavy Equipment": "HEQ",
    "Fluid Handling": "FLD"
  };
  return lookup[root] ?? root.slice(0, 3).toUpperCase();
};

export const generateMaterialCode = (settings: AppSettings, category?: Category) => {
  const prefix = settings.materialCodeFormat === "CATEGORY" ? categoryPrefix(category) : "MAT";
  return `${prefix}-${String(settings.nextSequence).padStart(6, "0")}`;
};
