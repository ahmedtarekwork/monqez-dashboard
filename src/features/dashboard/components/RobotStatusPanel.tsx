import { Check, Footprints, ShieldAlert, SquareRadical } from "lucide-react";
import { useRobot } from "../../../context/RobotContext";
import Panel from "../../../components/ui/Panel";
import SectionHeading from "../../../components/ui/SectionHeading";
export default function RobotStatusPanel() {
  const { stopped, autonomous, spraying, lastAction } = useRobot();
  const rows = [
    ["Obstacle avoidance", stopped ? "Paused" : "Active", !stopped],
    ["Fire detection", "Yes", true],
    [
      "Water spraying",
      spraying && !stopped ? "Active" : "Standby",
      spraying && !stopped,
    ],
    ["Tilt / MPU6050", "Stable", true],
  ];
  return (
    <Panel>
      <SectionHeading icon={SquareRadical} title="Robot status" />
      <div
        className={`flex items-center gap-3 rounded-xl border p-4 ${stopped ? "border-red-500/30 bg-red-500/10" : "border-emerald-500/20 bg-emerald-500/5"}`}
      >
        <span className="text-orange-300">
          {stopped ? <ShieldAlert size={24} /> : <Footprints size={24} />}
        </span>
        <div>
          <b className="text-sm text-white">
            {stopped
              ? "Emergency Stop Active"
              : autonomous
                ? "Moving Towards Fire"
                : "Manual Control"}
          </b>
          <p className="mt-1 text-[11px] text-slate-400">
            {stopped ? "Awaiting operator resume" : "Target detected · Zone A"}
          </p>
        </div>
      </div>
      <div className="mt-5 flex justify-between text-xs">
        <span className="text-slate-400">Mission progress</span>
        <b className="text-slate-200">{stopped ? "Paused · 67%" : "67%"}</b>
      </div>
      <div className="mt-2 h-1.5 rounded-full bg-slate-800">
        <div className="h-full w-[67%] rounded-full bg-orange-400" />
      </div>
      <div className="mt-5 space-y-3">
        {rows.map(([label, value, ok]) => (
          <div
            key={label as string}
            className="flex items-center gap-2 text-xs"
          >
            <span className={ok ? "text-emerald-400" : "text-amber-400"}>
              {ok ? <Check size={13} /> : <ShieldAlert size={13} />}
            </span>
            <span className="flex-1 text-slate-400">{label}</span>
            <b className={ok ? "text-emerald-300" : "text-amber-300"}>
              {value}
            </b>
          </div>
        ))}
      </div>
      <p className="mt-5 border-t border-slate-800 pt-4 text-[10px] leading-relaxed text-slate-500">
        {lastAction}
      </p>
    </Panel>
  );
}
