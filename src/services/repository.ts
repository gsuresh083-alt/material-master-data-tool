import {
  collection,
  deleteDoc,
  doc,
  getDocs,
  setDoc,
  writeBatch,
  type Firestore
} from "firebase/firestore";
import type { AppSettings, AttributeTemplate, Material, Modifier, Noun } from "../types";
import { getDb, isFirebaseConfigured } from "./firebase";
import { loadState, type PersistedState } from "./storage";

/**
 * Persistence repository. The AppStore talks only to this interface, so the
 * backing store (localStorage today, Firestore when configured, a REST API
 * later) is swappable without touching UI or store logic.
 *
 * localStorage remains the always-on cache in both modes; the repository adds
 * write-through to the real database when one is available.
 */
export interface Repository {
  kind: "local" | "firestore";
  /** Load the full state. Returns null when the backend is empty/unavailable (caller seeds). */
  init(): Promise<PersistedState | null>;
  /** True when init() found an empty backend and the caller's seed data should be pushed. */
  needsSeed: boolean;
  seed(state: Omit<PersistedState, "version">): Promise<void>;
  upsertMaterial(material: Material): void;
  upsertNoun(noun: Noun): void;
  upsertModifier(modifier: Modifier): void;
  upsertTemplate(template: AttributeTemplate): void;
  saveSettings(settings: AppSettings): void;
  /** Wipe backend data and re-seed (Settings → Reset). */
  reset(state: Omit<PersistedState, "version">): Promise<void>;
}

/** Firestore rejects `undefined` values — strip them (and functions) via JSON round-trip. */
const sanitize = <T>(value: T): T => JSON.parse(JSON.stringify(value)) as T;

const COLLECTIONS = ["materials", "nouns", "modifiers", "templates"] as const;

class LocalRepository implements Repository {
  kind = "local" as const;
  needsSeed = false;

  async init(): Promise<PersistedState | null> {
    // The AppStore's blanket localStorage effect handles all persistence in
    // local mode; init simply surfaces whatever was cached.
    return loadState();
  }

  async seed(): Promise<void> {}
  upsertMaterial(): void {}
  upsertNoun(): void {}
  upsertModifier(): void {}
  upsertTemplate(): void {}
  saveSettings(): void {}
  async reset(): Promise<void> {}
}

class FirestoreRepository implements Repository {
  kind = "firestore" as const;
  needsSeed = false;
  private db: Firestore;
  private onError: (context: string, error: unknown) => void;

  constructor(db: Firestore, onError: (context: string, error: unknown) => void) {
    this.db = db;
    this.onError = onError;
  }

  async init(): Promise<PersistedState | null> {
    const [materials, nouns, modifiers, templates, config] = await Promise.all([
      getDocs(collection(this.db, "materials")),
      getDocs(collection(this.db, "nouns")),
      getDocs(collection(this.db, "modifiers")),
      getDocs(collection(this.db, "templates")),
      getDocs(collection(this.db, "config"))
    ]);

    if (materials.empty && nouns.empty) {
      this.needsSeed = true;
      return null;
    }

    const settingsDoc = config.docs.find((d) => d.id === "settings");
    return {
      version: 2,
      materials: materials.docs.map((d) => d.data() as Material),
      nouns: nouns.docs.map((d) => d.data() as Noun),
      modifiers: modifiers.docs.map((d) => d.data() as Modifier),
      templates: templates.docs.map((d) => d.data() as AttributeTemplate),
      settings: (settingsDoc?.data() as AppSettings | undefined) ?? (null as unknown as AppSettings)
    };
  }

  private async writeAll(state: Omit<PersistedState, "version">): Promise<void> {
    // Firestore batches cap at 500 operations — chunk defensively.
    const entries: { path: [string, string]; data: unknown }[] = [
      ...state.materials.map((m) => ({ path: ["materials", m.id] as [string, string], data: m })),
      ...state.nouns.map((n) => ({ path: ["nouns", n.id] as [string, string], data: n })),
      ...state.modifiers.map((m) => ({ path: ["modifiers", m.id] as [string, string], data: m })),
      ...state.templates.map((t) => ({ path: ["templates", t.id] as [string, string], data: t })),
      { path: ["config", "settings"] as [string, string], data: state.settings }
    ];
    for (let i = 0; i < entries.length; i += 400) {
      const batch = writeBatch(this.db);
      for (const entry of entries.slice(i, i + 400)) {
        batch.set(doc(this.db, ...entry.path), sanitize(entry.data));
      }
      await batch.commit();
    }
  }

  async seed(state: Omit<PersistedState, "version">): Promise<void> {
    try {
      await this.writeAll(state);
      this.needsSeed = false;
    } catch (error) {
      this.onError("seeding Firestore", error);
    }
  }

  private write(col: string, id: string, data: unknown): void {
    setDoc(doc(this.db, col, id), sanitize(data)).catch((error) => this.onError(`saving ${col}/${id}`, error));
  }

  upsertMaterial(material: Material): void {
    this.write("materials", material.id, material);
  }

  upsertNoun(noun: Noun): void {
    this.write("nouns", noun.id, noun);
  }

  upsertModifier(modifier: Modifier): void {
    this.write("modifiers", modifier.id, modifier);
  }

  upsertTemplate(template: AttributeTemplate): void {
    this.write("templates", template.id, template);
  }

  saveSettings(settings: AppSettings): void {
    this.write("config", "settings", settings);
  }

  async reset(state: Omit<PersistedState, "version">): Promise<void> {
    try {
      for (const col of COLLECTIONS) {
        const snap = await getDocs(collection(this.db, col));
        for (let i = 0; i < snap.docs.length; i += 400) {
          const batch = writeBatch(this.db);
          snap.docs.slice(i, i + 400).forEach((d) => batch.delete(d.ref));
          await batch.commit();
        }
      }
      await deleteDoc(doc(this.db, "config", "settings")).catch(() => {});
      await this.writeAll(state);
    } catch (error) {
      this.onError("resetting Firestore", error);
    }
  }
}

export function createRepository(onError: (context: string, error: unknown) => void): Repository {
  if (isFirebaseConfigured) {
    const db = getDb();
    if (db) return new FirestoreRepository(db, onError);
  }
  return new LocalRepository();
}
