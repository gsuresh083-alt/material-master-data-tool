import type { ButtonHTMLAttributes, InputHTMLAttributes, ReactNode, SelectHTMLAttributes, TextareaHTMLAttributes } from "react";
import { cn } from "../../utils/cn";

type ButtonVariant = "primary" | "secondary" | "ghost" | "danger" | "subtle";

const variantClasses: Record<ButtonVariant, string> = {
  primary: "bg-signal-600 text-white hover:bg-signal-500 shadow-sm",
  secondary: "bg-ink-900 text-white hover:bg-ink-800",
  ghost: "bg-transparent text-ink-800 hover:bg-steel-100",
  subtle: "bg-steel-100 text-ink-800 hover:bg-steel-200",
  danger: "bg-red-600 text-white hover:bg-red-500"
};

export function Button({
  variant = "primary",
  className,
  children,
  ...props
}: ButtonHTMLAttributes<HTMLButtonElement> & { variant?: ButtonVariant }) {
  return (
    <button
      className={cn(
        "inline-flex items-center justify-center gap-2 rounded-lg px-3.5 py-2 text-sm font-semibold transition disabled:cursor-not-allowed disabled:opacity-50",
        variantClasses[variant],
        className
      )}
      {...props}
    >
      {children}
    </button>
  );
}

export function Label({ children, required, hint }: { children: ReactNode; required?: boolean; hint?: string }) {
  return (
    <label className="mb-1 flex items-center gap-1 text-xs font-semibold text-ink-800">
      {children}
      {required && <span className="text-red-500">*</span>}
      {hint && <span className="font-normal text-steel-500">· {hint}</span>}
    </label>
  );
}

export function Input({ className, ...props }: InputHTMLAttributes<HTMLInputElement>) {
  return (
    <input
      className={cn(
        "w-full rounded-lg border border-steel-200 bg-white px-3 py-2 text-sm text-ink-900 placeholder:text-steel-500 focus:border-signal-500 focus:outline-none focus:ring-2 focus:ring-signal-500/20",
        className
      )}
      {...props}
    />
  );
}

export function Textarea({ className, ...props }: TextareaHTMLAttributes<HTMLTextAreaElement>) {
  return (
    <textarea
      className={cn(
        "w-full rounded-lg border border-steel-200 bg-white px-3 py-2 text-sm text-ink-900 placeholder:text-steel-500 focus:border-signal-500 focus:outline-none focus:ring-2 focus:ring-signal-500/20",
        className
      )}
      {...props}
    />
  );
}

export function Select({ className, children, ...props }: SelectHTMLAttributes<HTMLSelectElement> & { children: ReactNode }) {
  return (
    <select
      className={cn(
        "w-full rounded-lg border border-steel-200 bg-white px-3 py-2 text-sm text-ink-900 focus:border-signal-500 focus:outline-none focus:ring-2 focus:ring-signal-500/20",
        className
      )}
      {...props}
    >
      {children}
    </select>
  );
}

export function Field({
  label,
  required,
  hint,
  help,
  error,
  children
}: {
  label: string;
  required?: boolean;
  hint?: string;
  help?: string;
  error?: string;
  children: ReactNode;
}) {
  return (
    <div>
      <Label required={required} hint={hint}>
        {label}
      </Label>
      {children}
      {help && !error && <p className="mt-1 text-[11px] text-steel-500">{help}</p>}
      {error && <p className="mt-1 text-[11px] font-medium text-red-600">{error}</p>}
    </div>
  );
}
