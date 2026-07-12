import type { ReactNode } from "react";
import { Search, Inbox } from "lucide-react";
import { cn } from "../../utils/cn";

export function SearchInput({
  value,
  onChange,
  placeholder = "Search…",
  className
}: {
  value: string;
  onChange: (v: string) => void;
  placeholder?: string;
  className?: string;
}) {
  return (
    <div className={cn("relative", className)}>
      <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-steel-500" />
      <input
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="w-full rounded-lg border border-steel-200 bg-white py-2 pl-9 pr-3 text-sm text-ink-900 placeholder:text-steel-500 focus:border-signal-500 focus:outline-none focus:ring-2 focus:ring-signal-500/20"
      />
    </div>
  );
}

export function EmptyState({ title, message, icon }: { title: string; message?: string; icon?: ReactNode }) {
  return (
    <div className="flex flex-col items-center justify-center gap-2 px-6 py-12 text-center">
      <div className="text-steel-500">{icon ?? <Inbox className="h-8 w-8" />}</div>
      <p className="text-sm font-semibold text-ink-900">{title}</p>
      {message && <p className="max-w-sm text-xs text-steel-500">{message}</p>}
    </div>
  );
}

export function Tooltip({ text, children }: { text: string; children: ReactNode }) {
  return (
    <span className="group relative inline-flex">
      {children}
      <span className="pointer-events-none absolute bottom-full left-1/2 z-20 mb-1.5 hidden -translate-x-1/2 whitespace-nowrap rounded-md bg-ink-900 px-2 py-1 text-[11px] font-medium text-white group-hover:block">
        {text}
      </span>
    </span>
  );
}

export function SectionTitle({ children, className }: { children: ReactNode; className?: string }) {
  return <h2 className={cn("text-xs font-semibold uppercase tracking-wide text-steel-500", className)}>{children}</h2>;
}

export function KeyValue({ label, value }: { label: string; value: ReactNode }) {
  return (
    <div className="flex justify-between gap-4 py-1.5">
      <span className="text-xs text-steel-500">{label}</span>
      <span className="text-right text-xs font-medium text-ink-900">{value || "—"}</span>
    </div>
  );
}
