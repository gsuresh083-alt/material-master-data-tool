import { useState, type FormEvent } from "react";
import { Layers3, LogIn, UserPlus, AlertCircle } from "lucide-react";
import { authErrorMessage, signInWithEmail, signInWithGoogle, signUpWithEmail } from "../services/auth";
import { Button, Field, Input } from "../components/ui/controls";

type Mode = "signin" | "signup";

export function Login() {
  const [mode, setMode] = useState<Mode>("signin");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    setError("");
    if (!email.trim() || !password) {
      setError("Enter your email and password.");
      return;
    }
    setBusy(true);
    try {
      if (mode === "signin") await signInWithEmail(email.trim(), password);
      else await signUpWithEmail(email.trim(), password);
      // onAuthStateChanged in AuthProvider takes over from here.
    } catch (err) {
      setError(authErrorMessage(err));
    } finally {
      setBusy(false);
    }
  };

  const google = async () => {
    setError("");
    setBusy(true);
    try {
      await signInWithGoogle();
    } catch (err) {
      setError(authErrorMessage(err));
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-ink-950 p-4">
      <div className="w-full max-w-sm">
        <div className="mb-6 flex items-center justify-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-signal-600">
            <Layers3 className="h-6 w-6 text-white" />
          </div>
          <div>
            <p className="text-base font-bold leading-tight text-white">Material Master</p>
            <p className="text-xs text-steel-500">Data Creation Suite</p>
          </div>
        </div>

        <div className="rounded-2xl border border-steel-100 bg-white p-6 shadow-panel">
          <h1 className="text-lg font-bold text-ink-900">{mode === "signin" ? "Sign in" : "Create account"}</h1>
          <p className="mt-0.5 text-xs text-steel-500">
            {mode === "signin"
              ? "Access the material master data workspace"
              : "Register with your work email to get started"}
          </p>

          <form onSubmit={submit} className="mt-5 space-y-4">
            <Field label="Email" required>
              <Input
                type="email"
                autoComplete="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@company.com"
              />
            </Field>
            <Field label="Password" required hint={mode === "signup" ? "min 6 characters" : undefined}>
              <Input
                type="password"
                autoComplete={mode === "signin" ? "current-password" : "new-password"}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
              />
            </Field>

            {error && (
              <p className="flex items-start gap-2 rounded-lg bg-red-50 px-3 py-2 text-xs font-medium text-red-700 ring-1 ring-red-200">
                <AlertCircle className="mt-0.5 h-3.5 w-3.5 shrink-0" />
                {error}
              </p>
            )}

            <Button type="submit" disabled={busy} className="w-full">
              {mode === "signin" ? <LogIn className="h-4 w-4" /> : <UserPlus className="h-4 w-4" />}
              {busy ? "Please wait…" : mode === "signin" ? "Sign In" : "Create Account"}
            </Button>
          </form>

          <div className="my-4 flex items-center gap-3">
            <span className="h-px flex-1 bg-steel-100" />
            <span className="text-[11px] font-medium uppercase tracking-wide text-steel-500">or</span>
            <span className="h-px flex-1 bg-steel-100" />
          </div>

          <Button variant="subtle" onClick={google} disabled={busy} className="w-full">
            <svg className="h-4 w-4" viewBox="0 0 24 24" aria-hidden>
              <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 0 1-2.2 3.32v2.77h3.57c2.08-1.92 3.27-4.74 3.27-8.1Z" />
              <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84A11 11 0 0 0 12 23Z" />
              <path fill="#FBBC05" d="M5.84 14.1a6.6 6.6 0 0 1 0-4.2V7.06H2.18a11 11 0 0 0 0 9.88l3.66-2.84Z" />
              <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15A11 11 0 0 0 2.18 7.06L5.84 9.9C6.71 7.31 9.14 5.38 12 5.38Z" />
            </svg>
            Continue with Google
          </Button>

          <p className="mt-4 text-center text-xs text-steel-500">
            {mode === "signin" ? "No account yet?" : "Already registered?"}{" "}
            <button
              type="button"
              onClick={() => {
                setMode(mode === "signin" ? "signup" : "signin");
                setError("");
              }}
              className="font-semibold text-signal-600 hover:underline"
            >
              {mode === "signin" ? "Create one" : "Sign in"}
            </button>
          </p>
        </div>

        <p className="mt-4 text-center text-[11px] text-steel-500">
          Connected to Firebase project <span className="font-mono">{import.meta.env.VITE_FIREBASE_PROJECT_ID}</span>
        </p>
      </div>
    </div>
  );
}
