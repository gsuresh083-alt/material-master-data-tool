import type { AppSettings, AttributeTemplate, Material, Modifier, Noun } from "../types";

/**
 * Local persistence layer. Everything the user can mutate is serialised under a
 * single versioned key. Swapping this module for a REST/DB client later requires
 * no changes to the store's public surface.
 */

const KEY = "mmdt.state.v2";

export interface PersistedState {
  version: number;
  materials: Material[];
  nouns: Noun[];
  modifiers: Modifier[];
  templates: AttributeTemplate[];
  settings: AppSettings;
}

const VERSION = 2;

export const loadState = (): PersistedState | null => {
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as PersistedState;
    if (parsed.version !== VERSION) return null;
    return parsed;
  } catch {
    return null;
  }
};

export const saveState = (state: Omit<PersistedState, "version">) => {
  try {
    localStorage.setItem(KEY, JSON.stringify({ version: VERSION, ...state }));
  } catch {
    /* storage full or unavailable — non-fatal for a Phase 1 prototype */
  }
};

export const clearState = () => {
  try {
    localStorage.removeItem(KEY);
  } catch {
    /* ignore */
  }
};
