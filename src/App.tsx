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

function Router() {
  const { route } = useApp();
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
