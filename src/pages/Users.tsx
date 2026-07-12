import { useEffect, useState, type FormEvent } from "react";
import { Users as UsersIcon, ShieldCheck, UserPlus, Copy, AlertCircle, CheckCircle2 } from "lucide-react";
import { useAuth } from "../store/AuthStore";
import { useApp } from "../store/AppStore";
import { fetchAllUsers, updateUserRole } from "../services/userProfile";
import { createUserByAdmin, type CreateUserResult } from "../services/adminUsers";
import { authErrorMessage } from "../services/auth";
import type { Role, UserProfile } from "../types";
import { Card, CardHeader } from "../components/ui/Card";
import { Button, Field, Input, Select } from "../components/ui/controls";
import { Modal } from "../components/ui/Modal";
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
  const [showAdd, setShowAdd] = useState(false);
  const [newEmail, setNewEmail] = useState("");
  const [newRole, setNewRole] = useState<Role>("cataloguer");
  const [addError, setAddError] = useState("");
  const [creating, setCreating] = useState(false);
  const [created, setCreated] = useState<CreateUserResult | null>(null);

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

  const submitAdd = async (e: FormEvent) => {
    e.preventDefault();
    setAddError("");
    const email = newEmail.trim();
    if (!email) {
      setAddError("Enter the new user's email.");
      return;
    }
    if (!profile) return;
    setCreating(true);
    try {
      const result = await createUserByAdmin(email, newRole, profile.uid);
      setUsers((prev) => [...prev, result.profile]);
      setCreated(result);
      setShowAdd(false);
      setNewEmail("");
      setNewRole("cataloguer");
      pushToast({
        title: `${email} was created`,
        body: result.emailSent ? "Credentials emailed to the new user." : "Could not send the email — share the credentials shown.",
        tone: result.emailSent ? "success" : "warning"
      });
    } catch (error) {
      setAddError(authErrorMessage(error));
    } finally {
      setCreating(false);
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
          action={
            <Button type="button" onClick={() => setShowAdd(true)}>
              <UserPlus className="h-4 w-4" /> Add User
            </Button>
          }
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

      <Modal
        open={showAdd}
        onClose={() => {
          setShowAdd(false);
          setAddError("");
        }}
        title="Add User"
        subtitle="Creates the account, sets a temporary password, and emails it to them."
        footer={
          <>
            <Button type="button" variant="ghost" onClick={() => setShowAdd(false)} disabled={creating}>
              Cancel
            </Button>
            <Button type="submit" form="add-user-form" disabled={creating}>
              {creating ? "Creating…" : "Create & Send"}
            </Button>
          </>
        }
      >
        <form id="add-user-form" onSubmit={submitAdd} className="space-y-4">
          <Field label="Email" required>
            <Input
              type="email"
              autoComplete="off"
              value={newEmail}
              onChange={(e) => setNewEmail(e.target.value)}
              placeholder="person@company.com"
            />
          </Field>
          <Field label="Role" required>
            <Select value={newRole} onChange={(e) => setNewRole(e.target.value as Role)}>
              {ROLES.map((r) => (
                <option key={r} value={r}>
                  {r}
                </option>
              ))}
            </Select>
          </Field>
          {addError && (
            <p className="flex items-start gap-2 rounded-lg bg-red-50 px-3 py-2 text-xs font-medium text-red-700 ring-1 ring-red-200">
              <AlertCircle className="mt-0.5 h-3.5 w-3.5 shrink-0" />
              {addError}
            </p>
          )}
        </form>
      </Modal>

      <Modal
        open={created !== null}
        onClose={() => setCreated(null)}
        title="User created"
        subtitle={created?.emailSent ? "Credentials emailed to the new user." : "Email could not be sent — share these credentials manually."}
        footer={
          <Button type="button" onClick={() => setCreated(null)}>
            Done
          </Button>
        }
      >
        {created && (
          <div className="space-y-3">
            <div className="flex items-center gap-2 text-xs font-semibold text-ink-800">
              {created.emailSent ? (
                <CheckCircle2 className="h-4 w-4 text-emerald-600" />
              ) : (
                <AlertCircle className="h-4 w-4 text-amber-600" />
              )}
              {created.emailSent ? "Email sent" : created.emailError || "Email not sent"}
            </div>
            <div className="rounded-lg border border-steel-100 p-3">
              <p className="text-[10px] font-semibold uppercase tracking-wide text-steel-500">User ID</p>
              <p className="font-mono text-sm text-ink-900">{created.profile.email}</p>
            </div>
            <div className="rounded-lg border border-steel-100 p-3">
              <div className="flex items-center justify-between">
                <p className="text-[10px] font-semibold uppercase tracking-wide text-steel-500">Temporary password</p>
                <button
                  type="button"
                  onClick={() => navigator.clipboard.writeText(created.tempPassword)}
                  className="flex items-center gap-1 text-[11px] font-semibold text-signal-600 hover:underline"
                >
                  <Copy className="h-3 w-3" /> Copy
                </button>
              </div>
              <p className="font-mono text-sm text-ink-900">{created.tempPassword}</p>
            </div>
            <p className="text-[11px] text-steel-500">
              The user will be required to set their own password the first time they sign in.
            </p>
          </div>
        )}
      </Modal>
    </div>
  );
}
