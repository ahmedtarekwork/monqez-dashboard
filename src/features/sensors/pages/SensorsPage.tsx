import { Activity, Info } from "lucide-react";
import { sensors } from "../../../data/robotData";
import Panel from "../../../components/ui/Panel";
import SectionHeading from "../../../components/ui/SectionHeading";
import StatusBadge from "../../../components/ui/StatusBadge";
export default function SensorsPage() {
  return (
    <div className="space-y-6">
      <div>
        <p className="text-[10px] font-bold tracking-[.2em] text-slate-500">
          HARDWARE TELEMETRY
        </p>
        <h2 className="mt-2 text-2xl font-extrabold text-white">
          Sensor monitoring
        </h2>
        <p className="mt-1 text-sm text-slate-400">
          Live readings from the robot sensor suite.
        </p>
      </div>
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {sensors.map(({ name, model, value, state, tone, icon: Icon }) => (
          <Panel key={name} className="!p-5">
            <div className="flex items-start justify-between">
              <span className="grid h-11 w-11 place-items-center rounded-xl bg-slate-800 text-orange-300">
                <Icon size={21} />
              </span>
              <StatusBadge tone={tone}>{state}</StatusBadge>
            </div>
            <div className="mt-5">
              <p className="text-sm font-bold text-slate-100">{name}</p>
              <p className="mt-1 text-[11px] text-slate-500">{model}</p>
              <b className="mt-4 block text-2xl text-white">{value}</b>
            </div>
          </Panel>
        ))}
      </div>
      <div className="flex items-start gap-3 rounded-xl border border-sky-500/20 bg-sky-500/5 p-4 text-xs leading-relaxed text-sky-200">
        <Info size={17} className="mt-0.5 shrink-0" />
        These are sample readings for the UI preview. Real values will come from
        your Arduino telemetry API.
      </div>
    </div>
  );
}
