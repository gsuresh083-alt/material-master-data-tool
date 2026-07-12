import { AppProvider, useApp } from "./store/AppStore";
import { AppShell } from "./components/layout/AppShell";
import { ToastHost } from "./components/ui/ToastHost";
import { Dashboard } from "./pages/Dashboard";
import { CreateMaterial } from "./pages/CreateMaterial";
import { MaterialSearch } from "./pages/MaterialSearch";
import { DuplicateCheck } from "./pages/DuplicateCheck";
import { NounModifierLibrary } from "./pages/NounModifierLibrary";
import { TemplateManager } from "./pages/TemplateManager";
import { MaterialCatalogue } from "./pages/MaterialCatalogue";
import { DataQuality } from "./pages/DataQuality";
import { Settings } from "./pages/Settings";

function InitSplash() {
  return (
    <div className="flex min-h-[60vh] flex-col items-center justify-center gap-3">
      <div className="h-10 w-10 animate-spin rounded-full border-4 border-steel-200 border-t-signal-600" />
      <p className="text-sm font-semibold text-ink-900">Connecting to Firebase…</p>
      <p className="text-xs text-steel-500">Loading the material master from Firestore</p>
    </div>
  );
}

function Router() {
  const { route, initializing } = useApp();
  if (initializing) return <InitSplash />;
  switch (route) {
    case "create":
      return <CreateMaterial />;
    case "search":
      return <MaterialSearch />;
    case "duplicates":
      return <DuplicateCheck />;
    case "library":
      return <NounModifierLibrary />;
    case "templates":
      return <TemplateManager />;
    case "catalogue":
      return <MaterialCatalogue />;
    case "quality":
      return <DataQuality />;
    case "settings":
      return <Settings />;
    default:
      return <Dashboard />;
  }
}

export default function App() {
  return (
    <AppProvider>
      <AppShell>
        <Router />
      </AppShell>
      <ToastHost />
    </AppProvider>
  );
}
