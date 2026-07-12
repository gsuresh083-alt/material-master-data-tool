import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from "react";
import type { ReactNode } from "react";
import type {
  AppSettings,
  AttributeTemplate,
  Category,
  Material,
  Modifier,
  Noun,
  ToastMessage
} from "../types";
import { categories as seedCategories } from "../data/taxonomy";
import { nouns as seedNouns, modifiers as seedModifiers } from "../data/nounModifier";
import { attributeTemplates as seedTemplates } from "../data/attributeTemplates";
import { defaultSettings } from "../data/settings";
import { mockMaterials } from "../data/mockMaterials";
import { clearState, loadState, saveState } from "../services/storage";
import { createRepository } from "../services/repository";
import { generateMaterialCode } from "../services/materialCode";
import { uid } from "../utils/cn";
import { useAuth } from "./AuthStore";

export type RouteKey =
  | "dashboard"
  | "create"
  | "search"
  | "library"
  | "templates"
  | "duplicates"
  | "catalogue"
  | "quality"
  | "approvals"
  | "users"
  | "settings";

export type NewMaterialInput = Omit<Material, "id" | "code" | "createdAt">;

interface AppContextValue {
  // data
  materials: Material[];
  nouns: Noun[];
  modifiers: Modifier[];
  templates: AttributeTemplate[];
  categories: Category[];
  settings: AppSettings;
  toasts: ToastMessage[];
  // persistence
  dataSource: "local" | "firestore";
  initializing: boolean;
  // navigation
  route: RouteKey;
  routeParams: Record<string, unknown>;
  navigate: (route: RouteKey, params?: Record<string, unknown>) => void;
  // material actions
  createMaterial: (input: NewMaterialInput) => Material;
  updateMaterialStatus: (id: string, status: Material["status"]) => void;
  /** Reviewer/admin decision on a Submitted material. */
  reviewMaterial: (id: string, approve: boolean, comment: string) => void;
  // library actions
  addNoun: (noun: Omit<Noun, "id">) => Noun;
  updateNoun: (noun: Noun) => void;
  addModifier: (modifier: Omit<Modifier, "id">) => Modifier;
  mapModifierToNoun: (nounId: string, modifierId: string) => void;
  // template actions
  saveTemplate: (template: AttributeTemplate) => void;
  /** Bulk apply an Excel import: new/updated nouns, modifiers and templates in one pass. */
  importTemplateData: (data: {
    templates: AttributeTemplate[];
    newNouns: Noun[];
    updatedNouns: Noun[];
    newModifiers: Modifier[];
  }) => void;
  // settings
  updateSettings: (settings: AppSettings) => void;
  resetAll: () => void;
  // toasts
  pushToast: (toast: Omit<ToastMessage, "id">) => void;
  dismissToast: (id: string) => void;
}

const AppContext = createContext<AppContextValue | null>(null);

/**
 * Union persisted rows with seed rows added in later releases.
 * User edits win (persisted entry kept) unless the seed ships a higher
 * seedRevision (schema upgrade); brand-new seed ids are appended so catalogue
 * growth reaches existing installations.
 */
const mergeWithSeeds = <T extends { id: string; seedRevision?: number }>(
  persisted: T[] | undefined,
  seeds: T[]
): T[] => {
  if (!persisted) return seeds;
  const seedById = new Map(seeds.map((row) => [row.id, row]));
  const upgraded = persisted.map((row) => {
    const seed = seedById.get(row.id);
    return seed && (seed.seedRevision ?? 0) > (row.seedRevision ?? 0) ? seed : row;
  });
  const known = new Set(upgraded.map((row) => row.id));
  return [...upgraded, ...seeds.filter((row) => !known.has(row.id))];
};

export function AppProvider({ children }: { children: ReactNode }) {
  const { enabled: authEnabled, profile } = useAuth();
  const persisted = loadState();

  const [materials, setMaterials] = useState<Material[]>(persisted?.materials ?? mockMaterials);
  const [nouns, setNouns] = useState<Noun[]>(() => mergeWithSeeds(persisted?.nouns, seedNouns));
  const [modifiers, setModifiers] = useState<Modifier[]>(() => mergeWithSeeds(persisted?.modifiers, seedModifiers));
  const [templates, setTemplates] = useState<AttributeTemplate[]>(() => mergeWithSeeds(persisted?.templates, seedTemplates));
  const [settings, setSettings] = useState<AppSettings>(persisted?.settings ?? defaultSettings);
  const [toasts, setToasts] = useState<ToastMessage[]>([]);

  const [route, setRoute] = useState<RouteKey>("dashboard");
  const [routeParams, setRouteParams] = useState<Record<string, unknown>>({});

  const categories = seedCategories;
  const firstRender = useRef(true);

  const dismissToast = useCallback((id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const pushToast = useCallback(
    (toast: Omit<ToastMessage, "id">) => {
      const id = uid("toast");
      setToasts((prev) => [...prev, { ...toast, id }]);
      window.setTimeout(() => dismissToast(id), 4200);
    },
    [dismissToast]
  );

  // Repository (Firestore when configured via env, otherwise localStorage-only).
  const pushToastRef = useRef(pushToast);
  pushToastRef.current = pushToast;
  const repo = useMemo(
    () =>
      createRepository((context, error) => {
        console.error(`Persistence error while ${context}:`, error);
        pushToastRef.current({
          title: "Database sync failed",
          body: `Error while ${context}. Changes are still saved locally.`,
          tone: "danger"
        });
      }),
    []
  );
  const [initializing, setInitializing] = useState(repo.kind === "firestore");

  // Pull state from Firestore on startup; seed it on first ever run.
  useEffect(() => {
    if (repo.kind !== "firestore") return;
    let cancelled = false;
    repo
      .init()
      .then(async (state) => {
        if (cancelled) return;
        if (state) {
          setMaterials(state.materials);
          setNouns(mergeWithSeeds(state.nouns, seedNouns));
          setModifiers(mergeWithSeeds(state.modifiers, seedModifiers));
          setTemplates(mergeWithSeeds(state.templates, seedTemplates));
          setSettings(state.settings ?? defaultSettings);
        } else if (repo.needsSeed) {
          await repo.seed({ materials, nouns, modifiers, templates, settings });
          pushToastRef.current({
            title: "Firestore seeded",
            body: "Initial catalogue pushed to your Firebase project.",
            tone: "success"
          });
        }
      })
      .catch((error) => {
        console.error("Firestore init failed:", error);
        pushToastRef.current({
          title: "Could not reach Firestore",
          body: "Running from local data. Check your Firebase config and rules.",
          tone: "warning"
        });
      })
      .finally(() => {
        if (!cancelled) setInitializing(false);
      });
    return () => {
      cancelled = true;
    };
    // Intentionally runs once with the initial local snapshot for seeding.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [repo]);

  // localStorage stays the always-on offline cache in both modes.
  useEffect(() => {
    if (firstRender.current) {
      firstRender.current = false;
      return;
    }
    saveState({ materials, nouns, modifiers, templates, settings });
  }, [materials, nouns, modifiers, templates, settings]);

  const navigate = useCallback((next: RouteKey, params: Record<string, unknown> = {}) => {
    setRoute(next);
    setRouteParams(params);
    if (typeof window !== "undefined") window.scrollTo({ top: 0 });
  }, []);

  const createMaterial = useCallback(
    (input: NewMaterialInput) => {
      const category = categories.find((c) => c.id === input.categoryId);
      const code = generateMaterialCode(settings, category);
      const now = new Date().toISOString();
      // Database mode routes new records through the approval workflow;
      // local single-operator mode activates immediately.
      const workflow = authEnabled;
      const material: Material = {
        ...input,
        id: uid("mat"),
        code,
        createdAt: now,
        status: workflow ? "Submitted" : input.status,
        createdBy: profile?.uid,
        createdByEmail: profile?.email,
        submittedAt: workflow ? now : undefined
      };
      const nextSettings = { ...settings, nextSequence: settings.nextSequence + 1 };
      setMaterials((prev) => [material, ...prev]);
      setSettings(nextSettings);
      repo.upsertMaterial(material);
      repo.saveSettings(nextSettings);
      return material;
    },
    [categories, settings, repo, authEnabled, profile]
  );

  const updateMaterialStatus = useCallback(
    (id: string, status: Material["status"]) => {
      const current = materials.find((m) => m.id === id);
      if (!current) return;
      const updated = { ...current, status };
      setMaterials((prev) => prev.map((m) => (m.id === id ? updated : m)));
      repo.upsertMaterial(updated);
    },
    [materials, repo]
  );

  const reviewMaterial = useCallback(
    (id: string, approve: boolean, comment: string) => {
      const current = materials.find((m) => m.id === id);
      if (!current) return;
      const updated: Material = {
        ...current,
        status: approve ? "Active" : "Rejected",
        reviewedBy: profile?.uid,
        reviewedByEmail: profile?.email,
        reviewedAt: new Date().toISOString(),
        reviewComment: comment || undefined
      };
      setMaterials((prev) => prev.map((m) => (m.id === id ? updated : m)));
      repo.upsertMaterial(updated);
    },
    [materials, repo, profile]
  );

  const addNoun = useCallback(
    (noun: Omit<Noun, "id">) => {
      const created: Noun = { ...noun, id: uid("noun") };
      setNouns((prev) => [...prev, created]);
      repo.upsertNoun(created);
      return created;
    },
    [repo]
  );

  const updateNoun = useCallback(
    (noun: Noun) => {
      setNouns((prev) => prev.map((n) => (n.id === noun.id ? noun : n)));
      repo.upsertNoun(noun);
    },
    [repo]
  );

  const addModifier = useCallback(
    (modifier: Omit<Modifier, "id">) => {
      const created: Modifier = { ...modifier, id: uid("mod") };
      setModifiers((prev) => [...prev, created]);
      repo.upsertModifier(created);
      return created;
    },
    [repo]
  );

  const mapModifierToNoun = useCallback(
    (nounId: string, modifierId: string) => {
      const current = nouns.find((n) => n.id === nounId);
      if (!current || current.modifierIds.includes(modifierId)) return;
      const updated = { ...current, modifierIds: [...current.modifierIds, modifierId] };
      setNouns((prev) => prev.map((n) => (n.id === nounId ? updated : n)));
      repo.upsertNoun(updated);
    },
    [nouns, repo]
  );

  const saveTemplate = useCallback(
    (template: AttributeTemplate) => {
      setTemplates((prev) => {
        const exists = prev.some((t) => t.id === template.id);
        return exists ? prev.map((t) => (t.id === template.id ? template : t)) : [...prev, template];
      });
      repo.upsertTemplate(template);
    },
    [repo]
  );

  const importTemplateData = useCallback<AppContextValue["importTemplateData"]>(
    ({ templates: tpls, newNouns, updatedNouns, newModifiers }) => {
      if (newModifiers.length) {
        setModifiers((prev) => [...prev, ...newModifiers]);
        newModifiers.forEach((m) => repo.upsertModifier(m));
      }
      const nounChanges = [...newNouns, ...updatedNouns];
      if (nounChanges.length) {
        setNouns((prev) => {
          const byId = new Map(prev.map((n) => [n.id, n]));
          nounChanges.forEach((n) => byId.set(n.id, n));
          return [...byId.values()];
        });
        nounChanges.forEach((n) => repo.upsertNoun(n));
      }
      if (tpls.length) {
        setTemplates((prev) => {
          const byId = new Map(prev.map((t) => [t.id, t]));
          tpls.forEach((t) => byId.set(t.id, t));
          return [...byId.values()];
        });
        tpls.forEach((t) => repo.upsertTemplate(t));
      }
    },
    [repo]
  );

  const updateSettings = useCallback(
    (next: AppSettings) => {
      setSettings(next);
      repo.saveSettings(next);
    },
    [repo]
  );

  const resetAll = useCallback(() => {
    clearState();
    setMaterials(mockMaterials);
    setNouns(seedNouns);
    setModifiers(seedModifiers);
    setTemplates(seedTemplates);
    setSettings(defaultSettings);
    void repo.reset({
      materials: mockMaterials,
      nouns: seedNouns,
      modifiers: seedModifiers,
      templates: seedTemplates,
      settings: defaultSettings
    });
  }, [repo]);

  const value = useMemo<AppContextValue>(
    () => ({
      materials,
      nouns,
      modifiers,
      templates,
      categories,
      settings,
      toasts,
      dataSource: repo.kind,
      initializing,
      route,
      routeParams,
      navigate,
      createMaterial,
      updateMaterialStatus,
      reviewMaterial,
      addNoun,
      updateNoun,
      addModifier,
      mapModifierToNoun,
      saveTemplate,
      importTemplateData,
      updateSettings,
      resetAll,
      pushToast,
      dismissToast
    }),
    [
      materials,
      nouns,
      modifiers,
      templates,
      categories,
      settings,
      toasts,
      repo.kind,
      initializing,
      route,
      routeParams,
      navigate,
      createMaterial,
      updateMaterialStatus,
      reviewMaterial,
      addNoun,
      updateNoun,
      addModifier,
      mapModifierToNoun,
      saveTemplate,
      importTemplateData,
      updateSettings,
      resetAll,
      pushToast,
      dismissToast
    ]
  );

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error("useApp must be used within AppProvider");
  return ctx;
}
