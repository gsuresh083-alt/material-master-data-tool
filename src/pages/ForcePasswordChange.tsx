import { useState, type FormEvent } from "react";
import { KeyRound, AlertCircle } from "lucide-react";
import { EmailAuthProvider, reauthenticateWithCredential, updatePassword } from "firebase/auth";
import { authErrorMessage, getAuthInstance } from "../services/auth";
import { clearMustChangePassword } from "../services/userProfile";
import { useAuth } from "../store/AuthStore";
import { Button, Field, Input } from "../components/ui/controls";

export function ForcePasswordChange() {
  const { user, refreshProfile } = useAuth();
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    setError("");
    if (newPassword.length < 6) {
      setError("New password must be at least 6 characters.");
      return;
    }
    if (newPassword !== confirm) {
      setError("Passwords do not match.");
      return;
    }
    if (!user?.email) {
      setError("Missing account email.");
      return;
    }
    setBusy(true);
    try {
      const auth = getAuthInstance()!;
      const credential = EmailAuthProvider.credential(user.email, currentPassword);
      await reauthenticateWithCredential(auth.currentUser!, credential);
      await updatePassword(auth.currentUser!, newPassword);
      await clearMustChangePassword(user.uid);
      await refreshProfile();
    } catch (err) {
      setError(authErrorMessage(err));
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-ink-950 p-4">
      <div className="w-full max-w-sm rounded-2xl border border-steel-100 bg-white p-6 shadow-panel">
        <div className="mb-5 flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-signal-600">
            <KeyRound className="h-5 w-5 text-white" />
          </div>
          <div>
            <h1 className="text-base font-bold text-ink-900">Set a new password</h1>
            <p className="text-xs text-steel-500">Your account was created by an admin — choose your own password to continue.</p>
          </div>
        </div>

        <form onSubmit={submit} className="space-y-4">
          <Field label="Temporary password" required>
            <Input
              type="password"
              autoComplete="current-password"
              value={currentPassword}
              onChange={(e) => setCurrentPassword(e.target.value)}
              placeholder="From your invite email"
            />
          </Field>
          <Field label="New password" required hint="min 6 characters">
            <Input
              type="password"
              autoComplete="new-password"
              value={newPassword}
              onChange={(e) => setNewPassword(e.target.value)}
            />
          </Field>
          <Field label="Confirm new password" required>
            <Input
              type="password"
              autoComplete="new-password"
              value={confirm}
              onChange={(e) => setConfirm(e.target.value)}
            />
          </Field>

          {error && (
            <p className="flex items-start gap-2 rounded-lg bg-red-50 px-3 py-2 text-xs font-medium text-red-700 ring-1 ring-red-200">
              <AlertCircle className="mt-0.5 h-3.5 w-3.5 shrink-0" />
              {error}
            </p>
          )}

          <Button type="submit" disabled={busy} className="w-full">
            {busy ? "Please wait…" : "Change password & continue"}
          </Button>
        </form>
      </div>
    </div>
  );
}
