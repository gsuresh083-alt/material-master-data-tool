import type { Material, MaterialSpecification } from "../types";
import { categories } from "./taxonomy";
import { nouns, modifiers, modifierById } from "./nounModifier";
import { attributeTemplates } from "./attributeTemplates";
import { defaultSettings } from "./settings";
import { calculateCompleteness, generateLongDescription, generateShortDescription } from "../services/descriptionEngine";

const plants = [
  ["Blast Furnace", "Integrated Steel Plants"],
  ["Coke Oven", "Integrated Steel Plants"],
  ["Sinter Plant", "Integrated Steel Plants"],
  ["Pellet Plant", "Pellet Plants"],
  ["Hot Rolling Mill", "Rolling Mills"],
  ["Cold Rolling Mill", "Rolling Mills"],
  ["Captive Power Plant", "Power Plants"],
  ["Iron Ore Mine", "Mining"],
  ["Refractory Plant", "Refractory Plants"],
  ["Heavy Machine Shop", "Heavy Engineering"]
];

const makers = ["SKF", "FAG", "TIMKEN", "NTN", "NSK", "SIEMENS", "ABB", "WEG", "KSB", "KIRLOSKAR", "FLOWSERVE", "AUDCO", "YOKOGAWA", "ENDRESS+HAUSER", "PARKER", "REXNORD"];

const valueFor = (key: string, index: number): string | number => {
  const pick = <T,>(values: T[]) => values[index % values.length];
  const values: Record<string, string | number> = {
    bearingType: pick(["DEEP GROOVE", "ANGULAR CONTACT", "SELF ALIGNING"]),
    boreDiameter: pick([20, 25, 30, 35, 40, 50, 60, 75]),
    outsideDiameter: pick([47, 52, 62, 72, 80, 90, 110, 130]),
    width: pick([12, 15, 17, 19, 20, 25, 30]),
    sealType: pick(["2RS", "ZZ", "OPEN", "RS"]),
    clearance: pick(["CN", "C3", "C4"]),
    material: pick(["CHROME STEEL", "SS", "CS", "CI", "RUBBER", "PTFE"]),
    loadRating: pick([12, 19, 26, 34, 52]),
    manufacturer: pick(makers),
    model: pick(["6205-2RS", "NU2208", "M2BAX160", "MEGA-50", "ETM-11", "KSB-150", "YTA110", "R70"]),
    partNumber: `PN-${String(10000 + index * 17)}`,
    standard: pick(["ISO 15", "DIN 625", "IS 1367", "ANSI B16.5"]),
    powerRating: pick([1.5, 3.7, 7.5, 11, 22, 55, 90]),
    voltage: pick([415, 690, 11000]),
    phase: "3 PH",
    speed: pick([740, 960, 1450, 2900]),
    frameSize: pick(["90L", "132M", "160L", "225S", "280M"]),
    mounting: pick(["B3", "B5", "B35"]),
    insulationClass: pick(["F", "H"]),
    protection: pick(["IP55", "IP65"]),
    capacity: pick([12, 24, 60, 110, 180, 250]),
    head: pick([18, 32, 45, 65, 90]),
    medium: pick(["WATER", "SLURRY", "OIL", "CHEMICAL"]),
    connectionSize: pick([25, 40, 50, 80, 100, 150]),
    size: pick([15, 25, 40, 50, 80, 100, 150]),
    pressureClass: pick(["PN16", "PN25", "150#", "300#"]),
    bodyMaterial: pick(["CI", "CS", "SS", "BRONZE"]),
    endConnection: pick(["FLANGED", "THREADED", "WAFER"]),
    seatMaterial: pick(["EPDM", "PTFE", "METAL"]),
    operation: pick(["HANDWHEEL", "LEVER", "GEAR OPERATED"]),
    ratio: pick(["10:1", "15:1", "20:1", "25:1"]),
    ratedTorque: pick([250, 450, 800, 1200]),
    inputSpeed: pick([960, 1450]),
    threadSize: pick(["M8", "M10", "M12", "M16", "M20", "M24"]),
    length: pick([25, 40, 50, 65, 80, 100]),
    grade: pick(["8.8", "10.9", "A2-70", "A4-80"]),
    finish: pick(["ZINC", "HDG", "PLAIN"]),
    core: pick(["3C", "4C", "7C", "12C"]),
    voltageGrade: pick([1.1, 3.3, 6.6]),
    conductor: pick(["COPPER", "ALUMINIUM"]),
    insulation: pick(["XLPE", "PVC"]),
    range: pick(["0-100 DEG C", "0-10 BAR", "0-5 M", "0-500 M3/HR"]),
    output: pick(["4-20MA", "HART", "PNP", "RTD"]),
    connection: pick(["M20", "1/2 NPT", "FLANGED"]),
    accuracy: pick([0.1, 0.25, 0.5]),
    processConnection: pick(["1/2 NPT", "DIN FLANGE", "TRI-CLAMP"]),
    nominalBore: pick([25, 50, 80, 100, 150]),
    schedule: pick(["SCH 40", "SCH 80", "STD"]),
    filterType: pick(["CARTRIDGE", "BAG", "ELEMENT"]),
    micronRating: pick([5, 10, 25, 40]),
    flowRate: pick([40, 80, 120, 200]),
    media: pick(["PAPER", "SS MESH", "FIBERGLASS"]),
    shaftDiameter: pick([25, 38, 50, 65]),
    sealFace: pick(["CARBON", "SIC", "TC"]),
    elastomer: pick(["NBR", "VITON", "EPDM"]),
    springMaterial: pick(["SS304", "SS316"]),
    thickness: pick([1.5, 3, 5]),
    boreSize: pick([25, 32, 45, 60]),
    torqueRating: pick([120, 250, 500]),
    diameter: pick([76, 89, 108, 133]),
    faceWidth: pick([250, 400, 600, 750]),
    shellMaterial: pick(["MS", "SS", "RUBBER LAGGED"]),
    drawingNumber: `DRG-${2000 + index}`
  };
  return values[key] ?? pick(["STANDARD", "HEAVY DUTY", "INDUSTRIAL"]);
};

const buildSpecs = (templateId: string, index: number): MaterialSpecification => {
  const template = attributeTemplates.find((item) => item.id === templateId);
  if (!template) return {};
  return Object.fromEntries(
    template.attributes
      .filter((attribute) => attribute.mandatory || attribute.sequence <= 7 || index % 3 !== 0)
      .map((attribute) => [attribute.key, valueFor(attribute.key, index)])
  );
};

const families = [
  "noun-bearing",
  "noun-motor",
  "noun-pump",
  "noun-valve",
  "noun-gearbox",
  "noun-bolt",
  "noun-nut",
  "noun-cable",
  "noun-sensor",
  "noun-transmitter",
  "noun-pipe",
  "noun-hose",
  "noun-filter",
  "noun-seal",
  "noun-gasket",
  "noun-coupling",
  "noun-roller",
  "noun-shaft"
];

export const mockMaterials: Material[] = Array.from({ length: 120 }, (_, index) => {
  const noun = nouns.find((item) => item.id === families[index % families.length]) ?? nouns[0];
  const modifierId = noun.modifierIds[index % noun.modifierIds.length];
  const modifier = modifierById(modifierId) ?? modifiers[0];
  const category = categories.find((item) => item.id === noun.categoryId) ?? categories[0];
  const template = attributeTemplates.find((item) => item.id === noun.attributeTemplateId);
  const specifications = buildSpecs(noun.attributeTemplateId, index);
  const shortDescription = generateShortDescription(noun, modifier, template, specifications, defaultSettings);
  const longDescription = generateLongDescription(noun, modifier, template, specifications, defaultSettings);
  const [plant, industry] = plants[index % plants.length];
  const code = `MAT-${String(index + 1).padStart(6, "0")}`;

  return {
    id: `mat-${index + 1}`,
    code,
    rawDescription: shortDescription,
    shortDescription,
    longDescription,
    categoryId: category.id,
    categoryPath: category.path,
    nounId: noun.id,
    noun: noun.name,
    modifierId: modifier.id,
    modifier: modifier.name,
    manufacturer: String(specifications.manufacturer ?? (index % 5 === 0 ? "" : makers[index % makers.length])),
    model: String(specifications.model ?? ""),
    partNumber: index % 7 === 0 ? "" : String(specifications.partNumber ?? `PN-${String(10000 + index * 17)}`),
    specifications,
    plant,
    industry,
    completenessScore: calculateCompleteness(template, specifications),
    duplicateRisk: index % 17 === 0 ? 91 : index % 11 === 0 ? 78 : index % 5 === 0 ? 58 : 22,
    status: index % 19 === 0 ? "Draft" : index % 29 === 0 ? "Blocked" : "Active",
    createdAt: new Date(2026, index % 7, (index % 27) + 1).toISOString()
  };
});
