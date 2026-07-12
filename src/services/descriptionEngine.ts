import type { AppSettings, AttributeTemplate, MaterialSpecification, Noun, Modifier } from "../types";
import { formatSpecificationValue, standardizeText } from "./standardizationEngine";

/**
 * Resolve the attribute template for a noun + modifier combination.
 * A template that names the modifier in `modifierIds` wins (e.g. the SPARE
 * noun resolves to the OEM template for the OEM modifier and to the
 * As-Per-Drawing template for AS PER DRAWING); otherwise the noun's default
 * template applies.
 */
export const resolveTemplate = (
  noun: Noun | undefined,
  modifierId: string | undefined,
  templates: AttributeTemplate[]
): AttributeTemplate | undefined => {
  if (!noun) return undefined;
  if (modifierId) {
    const specific = templates.find((t) => t.nounId === noun.id && t.modifierIds?.includes(modifierId));
    if (specific) return specific;
  }
  return templates.find((t) => t.id === noun.attributeTemplateId);
};

export const getMissingMandatoryAttributes = (template: AttributeTemplate, specifications: MaterialSpecification) =>
  template.attributes.filter((attribute) => attribute.mandatory && !specifications[attribute.key]);

export const calculateCompleteness = (template: AttributeTemplate | undefined, specifications: MaterialSpecification) => {
  if (!template) return 0;
  const total = template.attributes.length;
  if (!total) return 0;
  const completed = template.attributes.filter((attribute) => specifications[attribute.key]).length;
  return Math.round((completed / total) * 100);
};

const orderedAttributes = (template: AttributeTemplate, rule: AppSettings["descriptionRule"]) => {
  const ranked = new Map(rule.attributeSequence.map((role, index) => [role, index]));
  return [...template.attributes].sort((left, right) => {
    const leftRank = ranked.get(left.descriptionRole ?? "secondary") ?? 99;
    const rightRank = ranked.get(right.descriptionRole ?? "secondary") ?? 99;
    if (leftRank !== rightRank) return leftRank - rightRank;
    return left.sequence - right.sequence;
  });
};

export const generateShortDescription = (
  noun: Noun | undefined,
  modifier: Modifier | undefined,
  template: AttributeTemplate | undefined,
  specifications: MaterialSpecification,
  settings: AppSettings
) => {
  if (!noun || !modifier || !template) return "";
  const rule = settings.descriptionRule;
  // Values already conveyed by the noun/modifier prefix are dropped so a type
  // attribute that mirrors the modifier (e.g. modifier WORK + Roll Type WORK)
  // is not printed twice. The attribute is still kept in the long description.
  const prefix = new Set([noun.name.trim().toUpperCase(), modifier.name.trim().toUpperCase()]);
  const values = orderedAttributes(template, rule)
    .filter((attribute) => {
      if (!specifications[attribute.key]) return false;
      if (attribute.descriptionRole === "manufacturer") return rule.includeManufacturer;
      if (attribute.descriptionRole === "model") return rule.includeModel;
      if (attribute.descriptionRole === "partNumber") return false;
      return attribute.descriptionRole === "primary" || attribute.descriptionRole === "secondary";
    })
    .map((attribute) => formatSpecificationValue(specifications[attribute.key], rule.unitFormatting ? attribute.unit : undefined))
    .filter((value) => !prefix.has(value.trim().toUpperCase()))
    .slice(0, 5);

  const description = [noun.name, modifier.name, ...values].filter(Boolean).join(rule.separator);
  const standardized = rule.uppercase ? standardizeText(description) : description;
  return standardized.slice(0, rule.maxShortLength);
};

export const generateLongDescription = (
  noun: Noun | undefined,
  modifier: Modifier | undefined,
  template: AttributeTemplate | undefined,
  specifications: MaterialSpecification,
  settings: AppSettings
) => {
  if (!noun || !modifier || !template) return "";
  const parts = [`NOUN: ${noun.name}`, `MODIFIER: ${modifier.name}`];
  orderedAttributes(template, settings.descriptionRule)
    .filter((attribute) => specifications[attribute.key])
    .forEach((attribute) => {
      parts.push(`${attribute.label.toUpperCase()}: ${formatSpecificationValue(specifications[attribute.key], attribute.unit)}`);
    });
  return standardizeText(parts.join("; "));
};
