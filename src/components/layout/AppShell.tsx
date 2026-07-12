import type { ReactNode } from "react";
import { useApp, type RouteKey } from "../../store/AppStore";
import { Sidebar } from "./Sidebar";
import { Topbar } from "./Topbar";
import { cn } from "../../utils/cn";

const mobileItems: { key: RouteKey; label: string }[] = [
  { key: "dashboard", label: "Dashboard" },
  { key: "create", label: "Create" },
  { key: "search", label: "Search" },
  { key: "duplicates", label: "Duplicates" },
  { key: "approvals", label: "Approvals" },
  { key: "library", label: "Library" },
  { key: "templates", label: "Templates" },
  { key: "catalogue", label: "Catalogue" },
  { key: "quality", label: "Quality" },
  { key: "settings", label: "Settings" }
];

export function AppShell({ children }: { children: ReactNode }) {
  const { route, navigate } = useApp();
  return (
    <div className="flex min-h-screen bg-steel-50 text-ink-900">
      <Sidebar />
      <div className="flex min-w-0 flex-1 flex-col">
        <Topbar />
        <div className="flex gap-1 overflow-x-auto border-b border-steel-100 bg-white px-3 py-2 lg:hidden">
          {mobileItems.map((item) => (
            <button
              key={item.key}
              onClick={() => navigate(item.key)}
              className={cn(
                "whitespace-nowrap rounded-lg px-3 py-1.5 text-xs font-semibold",
                route === item.key ? "bg-signal-600 text-white" : "bg-steel-100 text-ink-800"
              )}
            >
              {item.label}
            </button>
          ))}
        </div>
        <main className="flex-1 p-4 sm:p-6">{children}</main>
      </div>
    </div>
  );
}
