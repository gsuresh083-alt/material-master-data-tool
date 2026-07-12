import type { ParsedMaterialInput } from "../types";
import type { Modifier, Noun } from "../types";
import { standardizeText } from "./standardizationEngine";

const manufacturers = [
  "SKF",
  "FAG",
  "TIMKEN",
  "NTN",
  "NSK",
  "SIEMENS",
  "ABB",
  "WEG",
  "KSB",
  "KIRLOSKAR",
  "GRUNDFOS",
  "FLOWSERVE",
  "AUDCO",
  "L&T",
  "ENDRESS",
  "YOKOGAWA",
  "ROSEMOUNT",
  "PARKER",
  "REXNORD",
  "FENNER"
];

export const parseRawDescription = (raw: string, nouns: Noun[], modifiers: Modifier[]): ParsedMaterialInput => {
  const text = standardizeText(raw);
  const tokens = text.split(" ");
  const noun = nouns.find((item) => tokens.includes(item.name));
  const modifier = modifiers.find((item) => tokens.includes(item.name));
  const manufacturer = manufacturers.find((maker) => text.includes(maker));
  const model = text.match(/\b[A-Z]{0,4}\d{2,5}[A-Z0-9./-]*\b/)?.[0];
  const partNumber = text.match(/\b(?:P\/?N|PART NO|PART)\s*[:#-]?\s*([A-Z0-9./-]{4,})\b/)?.[1] ?? model;
  const size = text.match(/\b\d+(?:\.\d+)?\s*(?:MM|IN|SQMM|M)\b/)?.[0];
  const material = ["SS", "MS", "CS", "CI", "PTFE", "RUBBER", "BRASS", "BRONZE"].find((item) => tokens.includes(item));
  const standard = text.match(/\b(?:IS|ISO|DIN|ASTM|ANSI)\s*[-:]?\s*[A-Z0-9./-]+\b/)?.[0];
  const rating = text.match(/\b\d+(?:\.\d+)?\s*(?:KW|V|KV|HP|BAR|RPM|KN|NM)\b/)?.[0];
  const identified = new Set([noun?.name, modifier?.name, manufacturer, model, partNumber, size, material, standard, rating].filter(Boolean));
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
