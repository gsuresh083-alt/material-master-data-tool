import { cn } from "../../utils/cn";

export interface ChartDatum {
  label: string;
  value: number;
  color?: string;
}

const PALETTE = ["#0b806a", "#2f7ab5", "#d88a11", "#7c5cbf", "#c2506b", "#3d9a8b", "#5b7183", "#b06a2c"];

/** Horizontal bar chart — good for category / noun rankings. */
export function BarChart({ data, unit = "" }: { data: ChartDatum[]; unit?: string }) {
  const max = Math.max(1, ...data.map((d) => d.value));
  return (
    <div className="space-y-2.5">
      {data.map((d, i) => (
        <div key={d.label} className="flex items-center gap-3">
          <span className="w-32 shrink-0 truncate text-xs text-ink-800" title={d.label}>
            {d.label}
          </span>
          <div className="h-2.5 flex-1 overflow-hidden rounded-full bg-steel-100">
            <div
              className="h-full rounded-full"
              style={{ width: `${(d.value / max) * 100}%`, backgroundColor: d.color ?? PALETTE[i % PALETTE.length] }}
            />
          </div>
          <span className="w-12 shrink-0 text-right text-xs font-semibold text-ink-900">
            {d.value}
            {unit}
          </span>
        </div>
      ))}
    </div>
  );
}

/** Donut chart with a legend — good for share/distribution. */
export function DonutChart({ data, centerLabel, centerValue }: { data: ChartDatum[]; centerLabel?: string; centerValue?: string }) {
  const total = data.reduce((s, d) => s + d.value, 0) || 1;
  const radius = 42;
  const circumference = 2 * Math.PI * radius;
  let offset = 0;

  return (
    <div className="flex flex-wrap items-center gap-6">
      <svg viewBox="0 0 120 120" className="h-40 w-40 -rotate-90">
        {data.map((d, i) => {
          const fraction = d.value / total;
          const dash = fraction * circumference;
          const seg = (
            <circle
              key={d.label}
              cx="60"
              cy="60"
              r={radius}
              fill="none"
              stroke={d.color ?? PALETTE[i % PALETTE.length]}
              strokeWidth="16"
              strokeDasharray={`${dash} ${circumference - dash}`}
              strokeDashoffset={-offset}
            />
          );
          offset += dash;
          return seg;
        })}
        {(centerValue || centerLabel) && (
          <g className="rotate-90" style={{ transformOrigin: "60px 60px" }}>
            <text x="60" y="56" textAnchor="middle" className="fill-ink-900 text-[16px] font-bold">
              {centerValue}
            </text>
            <text x="60" y="72" textAnchor="middle" className="fill-steel-500 text-[8px] uppercase">
              {centerLabel}
            </text>
          </g>
        )}
      </svg>
      <ul className="flex-1 space-y-1.5">
        {data.map((d, i) => (
          <li key={d.label} className="flex items-center gap-2 text-xs">
            <span className="h-2.5 w-2.5 rounded-sm" style={{ backgroundColor: d.color ?? PALETTE[i % PALETTE.length] }} />
            <span className="flex-1 text-ink-800">{d.label}</span>
            <span className="font-semibold text-ink-900">{Math.round((d.value / total) * 100)}%</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

/** Simple SVG line/area chart for monthly trend. */
export function TrendChart({ data }: { data: ChartDatum[] }) {
  const max = Math.max(1, ...data.map((d) => d.value));
  const w = 320;
  const h = 120;
  const step = data.length > 1 ? w / (data.length - 1) : w;
  const points = data.map((d, i) => `${i * step},${h - (d.value / max) * (h - 16) - 8}`);
  const path = points.join(" ");
  return (
    <div>
      <svg viewBox={`0 0 ${w} ${h}`} className="h-32 w-full">
        <polyline points={`0,${h} ${path} ${w},${h}`} fill="rgba(11,128,106,0.08)" stroke="none" />
        <polyline points={path} fill="none" stroke="#0b806a" strokeWidth="2.5" strokeLinejoin="round" strokeLinecap="round" />
        {data.map((d, i) => (
          <circle key={d.label} cx={i * step} cy={h - (d.value / max) * (h - 16) - 8} r="3" fill="#0b806a" />
        ))}
      </svg>
      <div className="mt-1 flex justify-between text-[10px] text-steel-500">
        {data.map((d) => (
          <span key={d.label}>{d.label}</span>
        ))}
      </div>
    </div>
  );
}

export function ProgressBar({ value, tone = "signal", className }: { value: number; tone?: "signal" | "amber" | "red" | "sky"; className?: string }) {
  const color = { signal: "bg-signal-600", amber: "bg-amber-500", red: "bg-red-500", sky: "bg-sky-500" }[tone];
  return (
    <div className={cn("h-2 w-full overflow-hidden rounded-full bg-steel-100", className)}>
      <div className={cn("h-full rounded-full transition-all", color)} style={{ width: `${Math.min(100, Math.max(0, value))}%` }} />
    </div>
  );
}

export function Gauge({ value, label }: { value: number; label: string }) {
  const radius = 52;
  const circ = Math.PI * radius;
  const dash = (value / 100) * circ;
  const color = value >= 80 ? "#0b806a" : value >= 60 ? "#d88a11" : "#c2506b";
  return (
    <div className="flex flex-col items-center">
      <svg viewBox="0 0 120 70" className="h-24 w-40">
        <path d="M8 64 A52 52 0 0 1 112 64" fill="none" stroke="#e7ecef" strokeWidth="12" strokeLinecap="round" />
        <path
          d="M8 64 A52 52 0 0 1 112 64"
          fill="none"
          stroke={color}
          strokeWidth="12"
          strokeLinecap="round"
          strokeDasharray={`${dash} ${circ}`}
        />
        <text x="60" y="58" textAnchor="middle" className="fill-ink-900 text-[22px] font-bold">
          {value}
        </text>
      </svg>
      <span className="text-xs font-medium text-steel-500">{label}</span>
    </div>
  );
}
