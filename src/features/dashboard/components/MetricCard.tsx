import type { LucideIcon } from "lucide-react";

const tones = {
  green: "text-emerald-300 bg-emerald-400/10",
  blue: "text-sky-300 bg-sky-400/10",
  orange: "text-orange-300 bg-orange-400/10",
  purple: "text-violet-300 bg-violet-400/10",
};

type Props = {
  icon: LucideIcon;
  color?: keyof typeof tones;
  percent?: number;
} & Record<"label" | "value" | "sub", string>;
export default function MetricCard({
  icon: Icon,
  label,
  value,
  sub,
  percent,
  color = "orange",
}: Props) {
  return (
    <article className="rounded-2xl border border-slate-800 bg-panel p-4 sm:p-5">
      <div className="mb-4 flex items-center justify-between">
        <span
          className={`grid h-10 w-10 place-items-center rounded-xl ${tones[color]}`}
        >
          <Icon size={21} />
        </span>
        <span className="text-[10px] font-bold uppercase tracking-wider text-slate-500">
          {sub}
        </span>
      </div>
      <p className="text-2xl font-extrabold tracking-tight text-white">
        {value}
      </p>
      <p className="mt-1 text-xs text-slate-400">{label}</p>
      {percent !== undefined && (
        <div className="mt-4 h-1.5 overflow-hidden rounded-full bg-slate-800">
          <div
            className="h-full rounded-full bg-orange-400"
            style={{ width: `${percent}%` }}
          />
        </div>
      )}
    </article>
  );
}
