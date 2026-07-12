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
import { generateMaterialCode } from "../services/materialCode";
import { uid } from "../utils/cn";

export type RouteKey =
  | "dashboard"
  | "create"
  | "search"
  | "library"
  | "templates"
  | "duplicates"
  | "catalogue"
  | "quality"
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
  // navigation
  route: RouteKey;
  routeParams: Record<string, unknown>;
  navigate: (route: RouteKey, params?: Record<string, unknown>) => void;
  // material actions
  createMaterial: (input: NewMaterialInput) => Material;
  updateMaterialStatus: (id: string, status: Material["status"]) => void;
  // library actions
  addNoun: (noun: Omit<Noun, "id">) => Noun;
  updateNoun: (noun: Noun) => void;
  addModifier: (modifier: Omit<Modifier, "id">) => Modifier;
  mapModifierToNoun: (nounId: string, modifierId: string) => void;
  // template actions
  saveTemplate: (template: AttributeTemplate) => void;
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
 * User edits win (persisted entry kept); brand-new seed ids are appended so
 * catalogue growth reaches existing installations.
 */
const mergeWithSeeds = <T extends { id: string; seedRevision?: number }>(
  persisted: T[] | undefined,
  seeds: T[]
): T[] => {
  if (!persisted) return seeds;
  const seedById = new Map(seeds.map((row) => [row.id, row]));
  // A seed shipped with a higher revision supersedes the persisted copy
  // (schema upgrade); otherwise the persisted row (user edits) wins.
  const upgraded = persisted.map((row) => {
    const seed = seedById.get(row.id);
    return seed && (seed.seedRevision ?? 0) > (row.seedRevision ?? 0) ? seed : row;
  });
  const known = new Set(upgraded.map((row) => row.id));
  return [...upgraded, ...seeds.filter((row) => !known.has(row.id))];
};

export function AppProvider({ children }: { children: ReactNode }) {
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

  // Persist any mutation of the durable slices.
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

  const createMaterial = useCallback(
    (input: NewMaterialInput) => {
      const category = categories.find((c) => c.id === input.categoryId);
      const code = generateMaterialCode(settings, category);
      const material: Material = {
        ...input,
        id: uid("mat"),
        code,
        createdAt: new Date().toISOString()
      };
      setMaterials((prev) => [material, ...prev]);
      setSettings((prev) => ({ ...prev, nextSequence: prev.nextSequence + 1 }));
      return material;
    },
    [categories, settings]
  );

  const updateMaterialStatus = useCallback((id: string, status: Material["status"]) => {
    setMaterials((prev) => prev.map((m) => (m.id === id ? { ...m, status } : m)));
  }, []);

  const addNoun = useCallback((noun: Omit<Noun, "id">) => {
    const created: Noun = { ...noun, id: uid("noun") };
    setNouns((prev) => [...prev, created]);
    return created;
  }, []);

  const updateNoun = useCallback((noun: Noun) => {
    setNouns((prev) => prev.map((n) => (n.id === noun.id ? noun : n)));
  }, []);

  const addModifier = useCallback((modifier: Omit<Modifier, "id">) => {
    const created: Modifier = { ...modifier, id: uid("mod") };
    setModifiers((prev) => [...prev, created]);
    return created;
  }, []);

  const mapModifierToNoun = useCallback((nounId: string, modifierId: string) => {
    setNouns((prev) =>
      prev.map((n) =>
        n.id === nounId && !n.modifierIds.includes(modifierId)
          ? { ...n, modifierIds: [...n.modifierIds, modifierId] }
          : n
      )
    );
  }, []);

  const saveTemplate = useCallback((template: AttributeTemplate) => {
    setTemplates((prev) => {
      const exists = prev.some((t) => t.id === template.id);
      return exists ? prev.map((t) => (t.id === template.id ? template : t)) : [...prev, template];
    });
  }, []);

  const updateSettings = useCallback((next: AppSettings) => setSettings(next), []);

  const resetAll = useCallback(() => {
    clearState();
    setMaterials(mockMaterials);
    setNouns(seedNouns);
    setModifiers(seedModifiers);
    setTemplates(seedTemplates);
    setSettings(defaultSettings);
  }, []);

  const value = useMemo<AppContextValue>(
    () => ({
      materials,
      nouns,
      modifiers,
      templates,
      categories,
      settings,
      toasts,
      route,
      routeParams,
      navigate,
      createMaterial,
      updateMaterialStatus,
      addNoun,
      updateNoun,
      addModifier,
      mapModifierToNoun,
      saveTemplate,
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
      route,
      routeParams,
      navigate,
      createMaterial,
      updateMaterialStatus,
      addNoun,
      updateNoun,
      addModifier,
      mapModifierToNoun,
      saveTemplate,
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
