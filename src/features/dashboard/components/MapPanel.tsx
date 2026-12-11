import { Bot, Flame, MapPin } from "lucide-react";
import Panel from "../../../components/ui/Panel";
import SectionHeading from "../../../components/ui/SectionHeading";
export default function MapPanel() {
  return (
    <Panel>
      <SectionHeading
        icon={MapPin}
        title="Robot location"
        action={
          <span className="rounded-full bg-slate-800 px-2.5 py-1 text-[9px] font-bold tracking-wider text-slate-400">
            SIMULATED MAP
          </span>
        }
      />
      <div
        className="relative h-60 overflow-hidden rounded-xl border border-slate-700 bg-[#142236]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(148,163,184,.07) 1px,transparent 1px),linear-gradient(90deg,rgba(148,163,184,.07) 1px,transparent 1px)",
          backgroundSize: "26px 26px",
        }}
      >
        <div className="absolute left-[8%] top-[12%] h-20 w-24 rounded-xl bg-slate-700/50" />
        <div className="absolute right-[9%] top-[10%] h-24 w-28 rounded-xl bg-slate-700/50" />
        <div className="absolute bottom-[10%] left-[35%] h-16 w-28 rounded-xl bg-emerald-900/40" />
        <div className="absolute left-[20%] top-[65%] h-1 w-[58%] rotate-[-28deg] rounded-full bg-sky-400/70 shadow-[0_0_12px_#38bdf8]" />
        <span className="absolute bottom-[22%] left-[17%] grid h-9 w-9 place-items-center rounded-full border border-sky-300 bg-sky-500 text-white shadow-lg">
          <Bot size={18} />
        </span>
        <span className="absolute right-[19%] top-[15%] grid h-9 w-9 place-items-center rounded-full border border-orange-300 bg-orange-500 text-white shadow-lg">
          <Flame size={19} fill="currentColor" />
        </span>
        <span className="absolute bottom-3 left-3 rounded bg-black/40 px-2 py-1 text-[9px] font-bold text-sky-200">
          ROBOT
        </span>
        <span className="absolute right-3 top-3 rounded bg-black/40 px-2 py-1 text-[9px] font-bold text-orange-200">
          FIRE ZONE A
        </span>
      </div>
      <div className="mt-3 flex gap-4 text-[10px] text-slate-500">
        <span className="flex items-center gap-1.5">
          <i className="h-2 w-2 rounded-full bg-sky-400" />
          Robot
        </span>
        <span className="flex items-center gap-1.5">
          <i className="h-2 w-2 rounded-full bg-orange-400" />
          Fire
        </span>
      </div>
    </Panel>
  );
}
