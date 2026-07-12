import type { ParsedMaterialInput } from "../types";
import type { Modifier, Noun } from "../types";
import { standardizeText } from "./standardizationEngine";

/**
 * Known manufacturer lexicon (mock/sample data for Phase 1).
 * Names are compared after standardization, so entries like "L&T" match the
 * cleaned token sequence "L T".
 */
const manufacturers = [
  // Bearings
  "SKF", "FAG", "TIMKEN", "NTN", "NSK", "INA", "KOYO", "NACHI", "ZKL",
  // Electrical / motors
  "SIEMENS", "ABB", "WEG", "CROMPTON", "BHARAT BIJLEE", "HAVELLS", "SCHNEIDER", "L&T", "EATON",
  // Pumps / fluid
  "KSB", "KIRLOSKAR", "GRUNDFOS", "FLOWSERVE", "SULZER", "EBARA", "WILO",
  // Valves
  "AUDCO", "KITZ", "VELAN", "SPIRAX", "FORBES MARSHALL",
  // Instrumentation
  "ENDRESS", "ENDRESS+HAUSER", "YOKOGAWA", "ROSEMOUNT", "EMERSON", "HONEYWELL", "WIKA", "DANFOSS", "IFM", "PEPPERL",
  // Hydraulics / pneumatics
  "PARKER", "REXROTH", "BOSCH REXROTH", "VICKERS", "HYDAC", "FESTO", "SMC", "ATLAS COPCO", "ELGI",
  // Power transmission
  "REXNORD", "FENNER", "SEW", "BONFIGLIOLI", "NORD", "DODGE", "GATES", "CONTITECH", "LOVEJOY",
  // Seals / filtration
  "JOHN CRANE", "BURGMANN", "CHESTERTON", "GARLOCK", "PALL", "DONALDSON", "MAHLE", "HYDAC FILTER",
  // Cables
  "POLYCAB", "FINOLEX", "KEI", "HAVELLS CABLE",
  // Mining / heavy
  "SANDVIK", "METSO", "THYSSENKRUPP", "VOITH", "FLSMIDTH"
];

// Pre-standardize the lexicon once so lookups match cleaned text.
const standardizedMakers = manufacturers
  .map((name) => ({ name, match: standardizeText(name) }))
  .sort((a, b) => b.match.length - a.match.length); // longest first: "BOSCH REXROTH" before "REXROTH"

/** Token shapes that look like models but are actually other specifications. */
const NON_MODEL_PATTERNS = [
  /^M\d{1,3}(?:X\d+(?:\.\d+)?)?$/, // thread sizes: M16, M12X1.5
  /^IP\d{2}$/, // ingress protection: IP55
  /^IE\d$/, // efficiency class: IE3
  /^PN\d{1,3}$/, // pressure rating: PN16
  /^SCH\d{1,3}$/, // pipe schedule
  /^C\d$/, // bearing clearance: C3
  /^\d{1,2}C$/, // cable cores: 3C
  /^(?:SS|EN|IS)\d{1,4}$/ // material grades: SS316, EN24
];

const RATING_UNITS = "KW|KV|HP|BAR|RPM|KN|NM|V|A|MA";
const SIZE_UNITS = "MM|CM|IN|SQMM|MICRON|M";

const isLikelyModel = (token: string) => {
  if (!/^[A-Z]{0,4}\d{2,5}[A-Z0-9./-]*$/.test(token)) return false;
  if (NON_MODEL_PATTERNS.some((p) => p.test(token))) return false;
  return true;
};

export const parseRawDescription = (raw: string, nouns: Noun[], modifiers: Modifier[]): ParsedMaterialInput => {
  const text = standardizeText(raw);
  const tokens = text.split(" ");

  const noun = nouns.find((item) => tokens.includes(item.name));
  const applicableModifierIds = noun ? new Set(noun.modifierIds) : null;
  // Prefer a modifier that is actually mapped to the identified noun.
  const modifier =
    modifiers.find((item) => applicableModifierIds?.has(item.id) && tokens.includes(item.name)) ??
    modifiers.find((item) => tokens.includes(item.name));

  const manufacturer = standardizedMakers.find((maker) => text.includes(maker.match))?.name;

  // Explicit part number markers win: "P/N", "PN:", "PART NO", "PART #".
  const explicitPart = text.match(/\b(?:P\/?N|PART\s*NO|PART)\s*[:#-]?\s*([A-Z0-9][A-Z0-9./-]{3,})/)?.[1];

  // Ratings and sizes are matched before model detection so their numbers
  // (e.g. "1450 RPM", "80 MM") are not mistaken for model numbers.
  const ratings = [...text.matchAll(new RegExp(`\\b\\d+(?:\\.\\d+)?\\s*(?:${RATING_UNITS})\\b`, "g"))].map((m) => m[0]);
  const sizes = [...text.matchAll(new RegExp(`\\b\\d+(?:\\.\\d+)?\\s*(?:${SIZE_UNITS})\\b`, "g"))].map((m) => m[0]);
  const rating = ratings[0];
  const size = sizes[0];
  const standard = text.match(/\b(?:IS|ISO|DIN|ASTM|ANSI|API|BS|JIS)\s*[-:]?\s*[A-Z]?\d[A-Z0-9./-]*\b/)?.[0];

  const consumed = new Set<string>([
    ...(explicitPart ? [explicitPart] : []),
    ...ratings.flatMap((r) => r.split(" ")),
    ...sizes.flatMap((s) => s.split(" ")),
    ...(standard ? standard.split(" ") : [])
  ]);

  const model = tokens.find((token) => !consumed.has(token) && isLikelyModel(token));
  const partNumber = explicitPart ?? model;

  const material = ["SS", "MS", "CS", "CI", "PTFE", "RUBBER", "BRASS", "BRONZE", "NBR", "VITON", "EPDM"].find((item) =>
    tokens.includes(item)
  );

  const identified = new Set(
    [noun?.name, modifier?.name, manufacturer, model, partNumber, size, material, standard, rating]
      .filter((v): v is string => Boolean(v))
      .flatMap((v) => v.split(" "))
  );
  const otherSpecs = tokens.filter((token) => !identified.has(token) && token.length > 2).slice(0, 10);

  return {
    noun: noun?.name,
    modifier: modifier?.name,
    manufacturer,
    model,
    partNumber,
    size,
    material,
    standard,
    rating,
    otherSpecs
  };
};
