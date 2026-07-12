import { useState } from "react";
import { PlusCircle, Search, Bell, ChevronRight, LogOut } from "lucide-react";
import { useApp, type RouteKey } from "../../store/AppStore";
import { useAuth } from "../../store/AuthStore";
import { signOutUser } from "../../services/auth";
import { Button } from "../ui/controls";

const titles: Record<RouteKey, { title: string; crumb: string }> = {
  dashboard: { title: "Material Master Data Dashboard", crumb: "Overview" },
  create: { title: "Create Material", crumb: "Create" },
  search: { title: "Material Search", crumb: "Create" },
  duplicates: { title: "Duplicate Check", crumb: "Create" },
  library: { title: "Noun–Modifier Library", crumb: "Governance" },
  templates: { title: "Attribute Templates", crumb: "Governance" },
  catalogue: { title: "Material Catalogue", crumb: "Governance" },
  quality: { title: "Data Quality Dashboard", crumb: "Governance" },
  approvals: { title: "Approvals", crumb: "Governance" },
  users: { title: "Users & Roles", crumb: "System" },
  settings: { title: "Settings", crumb: "System" }
};

export function Topbar() {
  const { route, navigate } = useApp();
  const { enabled, user } = useAuth();
  const [menuOpen, setMenuOpen] = useState(false);
  const meta = titles[route];

  const initials = (user?.email ?? "MD").slice(0, 2).toUpperCase();

  return (
    <header className="sticky top-0 z-30 flex items-center justify-between gap-4 border-b border-steel-100 bg-white/90 px-5 py-3 backdrop-blur">
      <div>
        <div className="flex items-center gap-1.5 text-[11px] font-medium text-steel-500">
          <span>Material Master</span>
          <ChevronRight className="h-3 w-3" />
          <span>{meta.crumb}</span>
        </div>
        <h1 className="text-lg font-bold text-ink-900">{meta.title}</h1>
      </div>
      <div className="flex items-center gap-2">
        <Button variant="ghost" onClick={() => navigate("search")} className="hidden sm:inline-flex">
          <Search className="h-4 w-4" />
          Search
        </Button>
        <Button onClick={() => navigate("create")}>
          <PlusCircle className="h-4 w-4" />
          <span className="hidden sm:inline">Create Material</span>
        </Button>
        <button className="relative rounded-lg p-2 text-steel-500 transition hover:bg-steel-100 hover:text-ink-900">
          <Bell className="h-5 w-5" />
          <span className="absolute right-1.5 top-1.5 h-2 w-2 rounded-full bg-amber-500" />
        </button>

        <div className="relative">
          <button
            onClick={() => enabled && setMenuOpen((v) => !v)}
            className="flex h-9 w-9 items-center justify-center rounded-full bg-ink-900 text-xs font-bold text-white"
            title={user?.email ?? "Local user"}
          >
            {initials}
          </button>
          {menuOpen && enabled && (
            <div className="absolute right-0 top-full z-40 mt-2 w-60 rounded-xl border border-steel-100 bg-white p-2 shadow-panel">
              <p className="truncate px-3 py-1.5 text-xs font-semibold text-ink-900">{user?.email}</p>
              <p className="px-3 pb-1.5 text-[11px] text-steel-500">Signed in via Firebase</p>
              <button
                onClick={() => {
                  setMenuOpen(false);
                  void signOutUser();
                }}
                className="flex w-full items-center gap-2 rounded-lg px-3 py-2 text-left text-sm font-medium text-red-600 hover:bg-red-50"
              >
                <LogOut className="h-4 w-4" /> Sign out
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
