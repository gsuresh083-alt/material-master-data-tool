import { CheckCircle2, Info, AlertTriangle, XCircle, X } from "lucide-react";
import { useApp } from "../../store/AppStore";
import type { ToastMessage } from "../../types";
import { cn } from "../../utils/cn";

const config: Record<NonNullable<ToastMessage["tone"]>, { icon: typeof Info; ring: string; text: string }> = {
  success: { icon: CheckCircle2, ring: "ring-emerald-200", text: "text-emerald-600" },
  info: { icon: Info, ring: "ring-sky-200", text: "text-sky-600" },
  warning: { icon: AlertTriangle, ring: "ring-amber-200", text: "text-amber-600" },
  danger: { icon: XCircle, ring: "ring-red-200", text: "text-red-600" }
};

export function ToastHost() {
  const { toasts, dismissToast } = useApp();
  return (
    <div className="pointer-events-none fixed bottom-4 right-4 z-[60] flex w-full max-w-sm flex-col gap-2">
      {toasts.map((toast) => {
        const c = config[toast.tone ?? "info"];
        const Icon = c.icon;
        return (
          <div
            key={toast.id}
            className={cn(
              "pointer-events-auto flex items-start gap-3 rounded-xl border border-steel-100 bg-white p-3.5 shadow-panel ring-1",
              c.ring
            )}
          >
            <Icon className={cn("mt-0.5 h-5 w-5 shrink-0", c.text)} />
            <div className="flex-1">
              <p className="text-sm font-semibold text-ink-900">{toast.title}</p>
              {toast.body && <p className="mt-0.5 text-xs text-steel-500">{toast.body}</p>}
            </div>
            <button
              onClick={() => dismissToast(toast.id)}
              className="rounded p-0.5 text-steel-500 hover:text-ink-900"
              aria-label="Dismiss"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        );
      })}
    </div>
  );
}
