import { AppProvider, useApp } from "./store/AppStore";
import { AuthProvider, useAuth } from "./store/AuthStore";
import { AppShell } from "./components/layout/AppShell";
import { ToastHost } from "./components/ui/ToastHost";
import { Login } from "./pages/Login";
import { ForcePasswordChange } from "./pages/ForcePasswordChange";
import { Dashboard } from "./pages/Dashboard";
import { CreateMaterial } from "./pages/CreateMaterial";
import { MaterialSearch } from "./pages/MaterialSearch";
import { DuplicateCheck } from "./pages/DuplicateCheck";
import { NounModifierLibrary } from "./pages/NounModifierLibrary";
import { TemplateManager } from "./pages/TemplateManager";
import { MaterialCatalogue } from "./pages/MaterialCatalogue";
import { DataQuality } from "./pages/DataQuality";
import { Approvals } from "./pages/Approvals";
import { Users } from "./pages/Users";
import { Settings } from "./pages/Settings";

function Splash({ title, subtitle }: { title: string; subtitle: string }) {
  return (
    <div className="flex min-h-[60vh] flex-col items-center justify-center gap-3">
      <div className="h-10 w-10 animate-spin rounded-full border-4 border-steel-200 border-t-signal-600" />
      <p className="text-sm font-semibold text-ink-900">{title}</p>
      <p className="text-xs text-steel-500">{subtitle}</p>
    </div>
  );
}

function Router() {
  const { route, initializing } = useApp();
  if (initializing) return <Splash title="Connecting to Firebase…" subtitle="Loading the material master from Firestore" />;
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
    case "approvals":
      return <Approvals />;
    case "users":
      return <Users />;
    case "settings":
      return <Settings />;
    default:
      return <Dashboard />;
  }
}

function Gate() {
  const { enabled, user, profile, loading } = useAuth();

  if (loading) {
    return (
      <div className="min-h-screen bg-steel-50">
        <Splash title="Checking session…" subtitle="Material Master Data Creation Suite" />
      </div>
    );
  }

  // Firebase mode requires a signed-in user; local mode runs open.
  if (enabled && !user) return <Login />;

  // Admin-provisioned accounts must set their own password before entering the app.
  if (enabled && profile?.mustChangePassword) return <ForcePasswordChange />;

  return (
    <AppProvider>
      <AppShell>
        <Router />
      </AppShell>
      <ToastHost />
    </AppProvider>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <Gate />
    </AuthProvider>
  );
}
