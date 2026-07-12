export type RecordStatus = "Active" | "Draft" | "Submitted" | "Rejected" | "Inactive" | "Blocked";

export type Role = "cataloguer" | "reviewer" | "admin";

export interface UserProfile {
  uid: string;
  email: string;
  role: Role;
  createdAt: string;
  /** Set when an admin creates the account; the user must set their own password before using the app. */
  mustChangePassword?: boolean;
  /** uid of the admin who created this account, absent for self-registered users. */
  createdBy?: string;
}
export type AttributeDataType = "Text" | "Number" | "Dropdown" | "Boolean" | "Date";
export type DuplicateClassification =
  | "Probable Duplicate"
  | "High Similarity"
  | "Possible Similar Material"
  | "Low Similarity";

export interface Category {
  id: string;
  name: string;
  parentId?: string;
  path: string[];
}

export interface Modifier {
  id: string;
  name: string;
  definition: string;
  status: "Active" | "Inactive";
}

export interface Noun {
  id: string;
  name: string;
  definition: string;
  categoryId: string;
  modifierIds: string[];
  attributeTemplateId: string;
  status: "Active" | "Inactive";
}

export interface Attribute {
  id: string;
  label: string;
  key: string;
  mandatory: boolean;
  unit?: string;
  dataType: AttributeDataType;
  allowedValues?: string[];
  sequence: number;
  descriptionRole?: "primary" | "secondary" | "manufacturer" | "model" | "partNumber";
  helpText?: string;
}

export interface AttributeTemplate {
  id: string;
  name: string;
  nounId: string;
  modifierIds?: string[];
  attributes: Attribute[];
  status: "Active" | "Draft";
  /** UNSPSC family/class reference. "TBD" until governance confirms the code. */
  unspsc?: string;
  /**
   * Bumped when a shipped seed template changes shape; on load, a seed with a
   * higher revision replaces the persisted copy so upgrades reach existing
   * browsers. Local edits to that template are superseded by the upgrade.
   */
  seedRevision?: number;
}

export interface MaterialSpecification {
  [key: string]: string | number | boolean | undefined;
}

export interface Material {
  id: string;
  code: string;
  rawDescription?: string;
  shortDescription: string;
  longDescription: string;
  categoryId: string;
  categoryPath: string[];
  nounId: string;
  noun: string;
  modifierId: string;
  modifier: string;
  manufacturer?: string;
  model?: string;
  partNumber?: string;
  specifications: MaterialSpecification;
  plant: string;
  industry: string;
  completenessScore: number;
  duplicateRisk: number;
  status: RecordStatus;
  createdAt: string;
  // Approval workflow stamps (populated in database mode)
  createdBy?: string;
  createdByEmail?: string;
  submittedAt?: string;
  reviewedBy?: string;
  reviewedByEmail?: string;
  reviewedAt?: string;
  reviewComment?: string;
}

export interface DuplicateScoreBreakdown {
  partNumber: number;
  manufacturerModel: number;
  nounModifier: number;
  attributes: number;
  description: number;
}

export interface DuplicateResult {
  material: Material;
  score: number;
  classification: DuplicateClassification;
  breakdown: DuplicateScoreBreakdown;
}

export interface DescriptionRule {
  separator: string;
  maxShortLength: number;
  uppercase: boolean;
  includeManufacturer: boolean;
  includeModel: boolean;
  attributeSequence: string[];
  unitFormatting: boolean;
}

export interface StandardizationRule {
  from: string;
  to: string;
  type: "unit" | "abbreviation" | "cleanup";
}

export interface DataQualityIssue {
  id: string;
  materialCode: string;
  severity: "High" | "Medium" | "Low";
  issue: string;
  field: string;
  recommendation: string;
}

export interface ParsedMaterialInput {
  noun?: string;
  modifier?: string;
  manufacturer?: string;
  model?: string;
  partNumber?: string;
  size?: string;
  material?: string;
  standard?: string;
  rating?: string;
  otherSpecs: string[];
}

export interface AppSettings {
  descriptionRule: DescriptionRule;
  materialCodeFormat: "MAT" | "CATEGORY";
  nextSequence: number;
}

export interface ToastMessage {
  id: string;
  title: string;
  body?: string;
  tone?: "success" | "warning" | "info" | "danger";
}
