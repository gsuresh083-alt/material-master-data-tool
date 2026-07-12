import { useEffect, useState } from "react";
import { Users as UsersIcon, ShieldCheck } from "lucide-react";
import { useAuth } from "../store/AuthStore";
import { useApp } from "../store/AppStore";
import { fetchAllUsers, updateUserRole } from "../services/userProfile";
import type { Role, UserProfile } from "../types";
import { Card, CardHeader } from "../components/ui/Card";
import { Select } from "../components/ui/controls";
import { Badge } from "../components/ui/Badge";
import { EmptyState } from "../components/ui/misc";
import { formatDate } from "../utils/cn";

const ROLES: Role[] = ["cataloguer", "reviewer", "admin"];

const roleTone: Record<Role, "info" | "warning" | "success"> = {
  cataloguer: "info",
  reviewer: "warning",
  admin: "success"
};

const roleHelp: Record<Role, string> = {
  cataloguer: "Creates material requests; cannot approve or edit governance data",
  reviewer: "Approves / rejects submissions; maintains nouns and templates",
  admin: "Full control including user role assignment"
};

export function Users() {
  const { profile, role, enabled } = useAuth();
  const { pushToast } = useApp();
  const [users, setUsers] = useState<UserProfile[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!enabled) {
      setLoading(false);
      return;
    }
    fetchAllUsers()
      .then(setUsers)
      .catch((error) => {
        console.error("Failed to load users:", error);
        pushToast({ title: "Could not load users", tone: "danger" });
      })
      .finally(() => setLoading(false));
  }, [enabled, pushToast]);

  const changeRole = async (target: UserProfile, next: Role) => {
    if (target.uid === profile?.uid) {
      pushToast({ title: "You cannot change your own role", tone: "warning" });
      return;
    }
    const previous = target.role;
    setUsers((prev) => prev.map((u) => (u.uid === target.uid ? { ...u, role: next } : u)));
    try {
      await updateUserRole(target.uid, next);
      pushToast({ title: `${target.email} is now ${next}`, tone: "success" });
    } catch (error) {
      console.error("Role update failed:", error);
      setUsers((prev) => prev.map((u) => (u.uid === target.uid ? { ...u, role: previous } : u)));
      pushToast({ title: "Role update failed", body: "Check Firestore rules and connectivity.", tone: "danger" });
    }
  };

  if (!enabled) {
    return (
      <Card>
        <EmptyState
          icon={<UsersIcon className="h-8 w-8" />}
          title="User management needs the Firebase database"
          message="Running in local storage mode — configure Firebase and sign in to manage users and roles."
        />
      </Card>
    );
  }

  if (role !== "admin") {
    return (
      <Card>
        <EmptyState
          icon={<ShieldCheck className="h-8 w-8" />}
          title="Admin access required"
          message="Only administrators can view and assign user roles."
        />
      </Card>
    );
  }

  return (
    <div className="space-y-5">
      <Card>
        <CardHeader
          icon={<UsersIcon className="h-4 w-4" />}
          title="Users & Roles"
          subtitle={`${users.length} registered user${users.length === 1 ? "" : "s"} · the first registered account became admin`}
        />
        {loading ? (
          <EmptyState title="Loading users…" />
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[680px] text-sm">
              <thead>
                <tr className="border-b border-steel-100 text-left text-[11px] uppercase tracking-wide text-steel-500">
                  <th className="px-5 py-2.5 font-semibold">Email</th>
                  <th className="px-5 py-2.5 font-semibold">Role</th>
                  <th className="px-5 py-2.5 font-semibold">Registered</th>
                  <th className="px-5 py-2.5 font-semibold">Change Role</th>
                </tr>
              </thead>
              <tbody>
                {users.map((u) => (
                  <tr key={u.uid} className="border-b border-steel-50">
                    <td className="px-5 py-2.5 text-ink-900">
                      {u.email}
                      {u.uid === profile?.uid && <span className="ml-2 text-[11px] font-semibold text-signal-600">(you)</span>}
                    </td>
                    <td className="px-5 py-2.5">
                      <Badge tone={roleTone[u.role]}>{u.role}</Badge>
                    </td>
                    <td className="whitespace-nowrap px-5 py-2.5 text-xs text-steel-500">{formatDate(u.createdAt)}</td>
                    <td className="px-5 py-2.5">
                      <Select
                        className="max-w-[160px]"
                        value={u.role}
                        disabled={u.uid === profile?.uid}
                        onChange={(e) => changeRole(u, e.target.value as Role)}
                      >
                        {ROLES.map((r) => (
                          <option key={r} value={r}>
                            {r}
                          </option>
                        ))}
                      </Select>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </Card>

      <Card>
        <CardHeader title="Role Reference" subtitle="What each role can do" />
        <div className="grid grid-cols-1 gap-3 px-5 py-4 md:grid-cols-3">
          {ROLES.map((r) => (
            <div key={r} className="rounded-xl border border-steel-100 p-4">
              <Badge tone={roleTone[r]}>{r}</Badge>
              <p className="mt-2 text-xs text-steel-500">{roleHelp[r]}</p>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}
