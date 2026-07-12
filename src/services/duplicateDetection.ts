import type { DuplicateClassification, DuplicateResult, Material, MaterialSpecification } from "../types";
import { descriptionSimilarity, standardizeText } from "./standardizationEngine";

const same = (left?: string, right?: string) =>
  Boolean(left && right && standardizeText(left) === standardizeText(right));

const attributeSimilarity = (left: MaterialSpecification, right: MaterialSpecification) => {
  const keys = [...new Set([...Object.keys(left), ...Object.keys(right)])].filter((key) => left[key] || right[key]);
  if (!keys.length) return 0;
  const matches = keys.filter((key) => same(String(left[key] ?? ""), String(right[key] ?? ""))).length;
  return matches / keys.length;
};

export const classifyDuplicateScore = (score: number): DuplicateClassification => {
  if (score >= 90) return "Probable Duplicate";
  if (score >= 75) return "High Similarity";
  if (score >= 50) return "Possible Similar Material";
  return "Low Similarity";
};

export const scoreDuplicateCandidate = (request: Partial<Material>, candidate: Material): DuplicateResult => {
  const partNumber = same(request.partNumber, candidate.partNumber) ? 40 : 0;
  const manufacturerModel = same(request.manufacturer, candidate.manufacturer) && same(request.model, candidate.model) ? 25 : 0;
  const nounModifier =
    request.noun === candidate.noun && request.modifier === candidate.modifier
      ? 15
      : request.noun === candidate.noun
        ? 8
        : 0;
  const attributes = Math.round(attributeSimilarity(request.specifications ?? {}, candidate.specifications) * 15);
  const description = Math.round(
    (descriptionSimilarity(request.longDescription ?? request.shortDescription ?? "", candidate.longDescription) / 100) * 5
  );

  const score = partNumber + manufacturerModel + nounModifier + attributes + description;

  return {
    material: candidate,
    score,
    classification: classifyDuplicateScore(score),
    breakdown: { partNumber, manufacturerModel, nounModifier, attributes, description }
  };
};

export const findDuplicates = (request: Partial<Material>, catalogue: Material[], limit = 8) =>
  catalogue
    .map((candidate) => scoreDuplicateCandidate(request, candidate))
    .sort((left, right) => right.score - left.score)
    .slice(0, limit);
