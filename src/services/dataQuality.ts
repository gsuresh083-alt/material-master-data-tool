import type { AttributeTemplate, DataQualityIssue, Material } from "../types";

export const buildDataQualityIssues = (materials: Material[], templates: AttributeTemplate[]): DataQualityIssue[] => {
  const issues: DataQualityIssue[] = [];
  materials.forEach((material) => {
    if (!material.manufacturer) {
      issues.push({
        id: `${material.id}-manufacturer`,
        materialCode: material.code,
        severity: "Medium",
        issue: "Missing manufacturer",
        field: "Manufacturer",
        recommendation: "Capture manufacturer when it is technically relevant or available."
      });
    }
    if (!material.partNumber) {
      issues.push({
        id: `${material.id}-part`,
        materialCode: material.code,
        severity: "Medium",
        issue: "Missing part number",
        field: "Part Number",
        recommendation: "Add OEM or catalogue part number to improve duplicate prevention."
      });
    }
    if (material.completenessScore < 70) {
      issues.push({
        id: `${material.id}-completeness`,
        materialCode: material.code,
        severity: "High",
        issue: "Incomplete technical specification",
        field: "Attributes",
        recommendation: "Complete mandatory and high-value optional attributes."
      });
    }
    if (/[a-z]/.test(material.shortDescription)) {
      issues.push({
        id: `${material.id}-case`,
        materialCode: material.code,
        severity: "Low",
        issue: "Non-standard description casing",
        field: "Short Description",
        recommendation: "Use uppercase standardized description rules."
      });
    }
    if (/\b(millimeter|millimetre|kilowatt|inches)\b/i.test(material.longDescription)) {
      issues.push({
        id: `${material.id}-unit`,
        materialCode: material.code,
        severity: "Low",
        issue: "Invalid unit formatting",
        field: "Long Description",
        recommendation: "Convert units to approved abbreviations."
      });
    }
  });

  templates
    .filter((template) => template.attributes.filter((attribute) => attribute.mandatory).length < 2)
    .forEach((template) => {
      issues.push({
        id: `${template.id}-weak-template`,
        materialCode: "TEMPLATE",
        severity: "Low",
        issue: "Template has limited mandatory controls",
        field: template.name,
        recommendation: "Review mandatory attributes for reliable standardization."
      });
    });

  return issues;
};

export const getQualityMetrics = (materials: Material[], issues: DataQualityIssue[]) => {
  const total = Math.max(materials.length, 1);
  const duplicatePercentage = Math.round((materials.filter((item) => item.duplicateRisk >= 75).length / total) * 100);
  const missingManufacturer = Math.round((materials.filter((item) => !item.manufacturer).length / total) * 100);
  const missingPartNumber = Math.round((materials.filter((item) => !item.partNumber).length / total) * 100);
  const averageCompleteness = Math.round(
    materials.reduce((sum, material) => sum + material.completenessScore, 0) / total
  );
  const highIssues = issues.filter((issue) => issue.severity === "High").length;
  const score = Math.max(45, Math.round(100 - duplicatePercentage * 0.5 - missingManufacturer * 0.2 - missingPartNumber * 0.2 - highIssues * 0.8));

  return {
    score,
    descriptionCompleteness: Math.round(
      (materials.filter((item) => item.shortDescription && item.longDescription).length / total) * 100
    ),
    attributeCompleteness: averageCompleteness,
    duplicatePercentage,
    missingManufacturer,
    missingPartNumber,
    invalidUnitFormatting: issues.filter((issue) => issue.issue === "Invalid unit formatting").length,
    nonStandardDescriptions: issues.filter((issue) => issue.issue === "Non-standard description casing").length
  };
};
