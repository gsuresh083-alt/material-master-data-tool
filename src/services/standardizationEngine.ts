import { standardizationRules } from "../data/settings";
import type { MaterialSpecification } from "../types";

const escapeRegExp = (value: string) => value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

export const normalizeWhitespace = (value: string) => value.replace(/\s+/g, " ").trim();

export const cleanSpecialCharacters = (value: string) =>
  value.replace(/[^\w\s.,;/#:+&-]/g, " ").replace(/_/g, " ");

export const standardizeText = (value: string, uppercase = true) => {
  let output = cleanSpecialCharacters(value);

  standardizationRules.forEach((rule) => {
    output = output.replace(new RegExp(`\\b${escapeRegExp(rule.from)}\\b`, "gi"), rule.to);
  });

  output = normalizeWhitespace(output);
  return uppercase ? output.toUpperCase() : output;
};

export const formatSpecificationValue = (value: unknown, unit?: string) => {
  if (value === undefined || value === null || value === "") return "";
  const normalized = standardizeText(String(value));
  if (!unit) return normalized;
  const unitUpper = unit.toUpperCase();
  return normalized.endsWith(unitUpper) ? normalized : `${normalized} ${unitUpper}`;
};

export const standardizeSpecifications = (specifications: MaterialSpecification) =>
  Object.fromEntries(
    Object.entries(specifications).map(([key, value]) => [
      key,
      typeof value === "string" ? standardizeText(value) : value
    ])
  );

export const tokenize = (value: string) =>
  standardizeText(value)
    .split(" ")
    .filter((token) => token.length > 1);

export const jaccardSimilarity = (left: string, right: string) => {
  const a = new Set(tokenize(left));
  const b = new Set(tokenize(right));
  if (!a.size && !b.size) return 0;
  const intersection = [...a].filter((token) => b.has(token)).length;
  const union = new Set([...a, ...b]).size;
  return intersection / union;
};

export const levenshteinSimilarity = (left: string, right: string) => {
  const a = standardizeText(left);
  const b = standardizeText(right);
  if (!a && !b) return 1;
  if (!a || !b) return 0;

  const matrix = Array.from({ length: a.length + 1 }, (_, row) =>
    Array.from({ length: b.length + 1 }, (_, col) => (row === 0 ? col : col === 0 ? row : 0))
  );

  for (let row = 1; row <= a.length; row += 1) {
    for (let col = 1; col <= b.length; col += 1) {
      const cost = a[row - 1] === b[col - 1] ? 0 : 1;
      matrix[row][col] = Math.min(
        matrix[row - 1][col] + 1,
        matrix[row][col - 1] + 1,
        matrix[row - 1][col - 1] + cost
      );
    }
  }

  const distance = matrix[a.length][b.length];
  return 1 - distance / Math.max(a.length, b.length);
};

export const descriptionSimilarity = (left: string, right: string) =>
  Math.round(((jaccardSimilarity(left, right) * 0.65 + levenshteinSimilarity(left, right) * 0.35) || 0) * 100);
