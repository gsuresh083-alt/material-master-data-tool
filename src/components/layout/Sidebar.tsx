import {
  LayoutDashboard,
  PlusCircle,
  Search,
  Library,
  ClipboardList,
  Copy,
  Boxes,
  ShieldCheck,
  Settings as SettingsIcon,
  Layers3,
  ClipboardCheck,
  Users as UsersIcon
} from "lucide-react";
import { useApp, type RouteKey } from "../../store/AppStore";
import { useAuth } from "../../store/AuthStore";
import { cn } from "../../utils/cn";

const items: { key: RouteKey; label: string; icon: typeof LayoutDashboard; group: string; adminOnly?: boolean }[] = [
  { key: "dashboard", label: "Dashboard", icon: LayoutDashboard, group: "Overview" },
  { key: "create", label: "Create Material", icon: PlusCircle, group: "Create" },
  { key: "search", label: "Material Search", icon: Search, group: "Create" },
  { key: "duplicates", label: "Duplicate Check", icon: Copy, group: "Create" },
  { key: "approvals", label: "Approvals", icon: ClipboardCheck, group: "Governance" },
  { key: "library", label: "Noun–Modifier Library", icon: Library, group: "Governance" },
  { key: "templates", label: "Attribute Templates", icon: ClipboardList, group: "Governance" },
  { key: "catalogue", label: "Material Catalogue", icon: Boxes, group: "Governance" },
  { key: "quality", label: "Data Quality", icon: ShieldCheck, group: "Governance" },
  { key: "users", label: "Users & Roles", icon: UsersIcon, group: "System", adminOnly: true },
  { key: "settings", label: "Settings", icon: SettingsIcon, group: "System" }
];

export function Sidebar() {
  const { route, navigate, dataSource, materials } = useApp();
  const { role, enabled } = useAuth();
  const pendingCount = materials.filter((m) => m.status === "Submitted").length;
  const canReview = role === "reviewer" || role === "admin";

  const visible = items.filter((i) => !i.adminOnly || role === "admin");
  const groups = [...new Set(visible.map((i) => i.group))];

  return (
    <aside className="hidden w-64 shrink-0 flex-col border-r border-ink-800 bg-ink-900 lg:flex">
      <div className="flex items-center gap-2.5 border-b border-ink-800 px-5 py-4">
        <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-signal-600">
          <Layers3 className="h-5 w-5 text-white" />
        </div>
        <div>
          <p className="text-sm font-bold leading-tight text-white">Material Master</p>
          <p className="text-[11px] text-steel-500">Data Creation Suite</p>
        </div>
      </div>

      <nav className="flex-1 overflow-y-auto px-3 py-4">
        {groups.map((group) => (
          <div key={group} className="mb-4">
            <p className="px-2 pb-1.5 text-[10px] font-semibold uppercase tracking-widest text-steel-500">{group}</p>
            {visible
              .filter((i) => i.group === group)
              .map((item) => {
                const Icon = item.icon;
                const active = route === item.key;
                return (
                  <button
                    key={item.key}
                    onClick={() => navigate(item.key)}
                    className={cn(
                      "mb-0.5 flex w-full items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition",
                      active ? "bg-signal-600 text-white" : "text-steel-200 hover:bg-ink-800 hover:text-white"
                    )}
                  >
                    <Icon className="h-4 w-4 shrink-0" />
                    <span className="flex-1 truncate text-left">{item.label}</span>
                    {item.key === "approvals" && canReview && pendingCount > 0 && (
                      <span className="rounded-full bg-amber-500 px-1.5 py-0.5 text-[10px] font-bold text-ink-950">
                        {pendingCount}
                      </span>
                    )}
                  </button>
                );
              })}
          </div>
        ))}
      </nav>

      <div className="border-t border-ink-800 px-5 py-3">
        <p className="flex items-center gap-1.5 text-[11px] text-steel-500">
          <span
            className={cn(
              "inline-block h-2 w-2 rounded-full",
              dataSource === "firestore" ? "bg-emerald-400" : "bg-amber-400"
            )}
          />
          {dataSource === "firestore" ? "Firebase Firestore connected" : "Local storage mode"}
        </p>
        <p className="text-[11px] text-steel-500">
          {enabled ? `Role: ${role}` : "Configure Firebase in .env.local"}
        </p>
      </div>
    </aside>
  );
}
