import { describe, expect, it } from "vitest";
import { nouns, modifiers } from "../nounModifier";
import { attributeTemplates } from "../attributeTemplates";
import { categories } from "../taxonomy";

describe("seed data integrity", () => {
  it("all ids are unique within each collection", () => {
    for (const rows of [nouns, modifiers, attributeTemplates, categories] as { id: string }[][]) {
      const ids = rows.map((r) => r.id);
      expect(new Set(ids).size).toBe(ids.length);
    }
  });

  it("every noun references an existing category, template, and modifiers", () => {
    const categoryIds = new Set(categories.map((c) => c.id));
    const templateIds = new Set(attributeTemplates.map((t) => t.id));
    const modifierIds = new Set(modifiers.map((m) => m.id));

    for (const noun of nouns) {
      expect(categoryIds.has(noun.categoryId), `${noun.name}: category ${noun.categoryId}`).toBe(true);
      expect(templateIds.has(noun.attributeTemplateId), `${noun.name}: template ${noun.attributeTemplateId}`).toBe(true);
      for (const modId of noun.modifierIds) {
        expect(modifierIds.has(modId), `${noun.name}: modifier ${modId}`).toBe(true);
      }
      expect(noun.modifierIds.length).toBeGreaterThan(0);
    }
  });

  it("every template references an existing noun and has ≥1 mandatory attribute", () => {
    const nounIds = new Set(nouns.map((n) => n.id));
    for (const template of attributeTemplates) {
      expect(nounIds.has(template.nounId), `${template.name}: noun ${template.nounId}`).toBe(true);
      expect(
        template.attributes.filter((a) => a.mandatory).length,
        `${template.name}: mandatory attributes`
      ).toBeGreaterThanOrEqual(1);
    }
  });

  it("attribute ids and sequences are unique within each template", () => {
    for (const template of attributeTemplates) {
      const ids = template.attributes.map((a) => a.id);
      const seqs = template.attributes.map((a) => a.sequence);
      expect(new Set(ids).size, `${template.name}: attr ids`).toBe(ids.length);
      expect(new Set(seqs).size, `${template.name}: sequences`).toBe(seqs.length);
    }
  });

  it("UNSPSC draft batch: every draft template carries a UNSPSC reference", () => {
    const drafts = attributeTemplates.filter((t) => t.status === "Draft");
    expect(drafts.length).toBeGreaterThanOrEqual(14);
    for (const t of drafts) {
      expect(t.unspsc, `${t.name}: unspsc`).toBeTruthy();
      expect(t.unspsc === "TBD" || /^\d{8}$/.test(t.unspsc!), `${t.name}: unspsc format ${t.unspsc}`).toBe(true);
    }
  });

  it("dropdown attributes always define allowed values", () => {
    for (const template of attributeTemplates) {
      for (const a of template.attributes) {
        if (a.dataType === "Dropdown") {
          expect(a.allowedValues?.length, `${template.name}.${a.label}`).toBeGreaterThan(0);
        }
      }
    }
  });

  it("every Number-type attribute declares a unit of measure (governance rule — use NOS for counts)", () => {
    for (const template of attributeTemplates) {
      for (const a of template.attributes) {
        if (a.dataType === "Number") {
          expect(a.unit?.trim(), `${template.name}.${a.label} is a Number attribute with no unit`).toBeTruthy();
        }
      }
    }
  });
});
