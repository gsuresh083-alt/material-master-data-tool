import { Check } from "lucide-react";
import { cn } from "../../utils/cn";

export function ProgressSteps({
  steps,
  current,
  onStepClick
}: {
  steps: string[];
  current: number;
  onStepClick?: (index: number) => void;
}) {
  return (
    <ol className="flex w-full items-center overflow-x-auto">
      {steps.map((label, i) => {
        const done = i < current;
        const active = i === current;
        const clickable = onStepClick && i <= current;
        return (
          <li key={label} className={cn("flex items-center", i < steps.length - 1 && "flex-1")}>
            <button
              type="button"
              disabled={!clickable}
              onClick={() => clickable && onStepClick?.(i)}
              className={cn("flex shrink-0 items-center gap-2", clickable && "cursor-pointer")}
            >
              <span
                className={cn(
                  "flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-xs font-bold transition",
                  done && "bg-signal-600 text-white",
                  active && "bg-ink-900 text-white ring-4 ring-ink-900/10",
                  !done && !active && "bg-steel-100 text-steel-500"
                )}
              >
                {done ? <Check className="h-4 w-4" /> : i + 1}
              </span>
              <span
                className={cn(
                  "hidden whitespace-nowrap text-xs font-semibold md:block",
                  active ? "text-ink-900" : done ? "text-signal-600" : "text-steel-500"
                )}
              >
                {label}
              </span>
            </button>
            {i < steps.length - 1 && <span className={cn("mx-2 h-0.5 flex-1 rounded", done ? "bg-signal-600" : "bg-steel-100")} />}
          </li>
        );
      })}
    </ol>
  );
}
