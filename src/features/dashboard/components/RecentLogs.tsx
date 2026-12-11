import { ChevronRight, Flame } from "lucide-react";
import { Link } from "react-router-dom";
import { useRobot } from "../../../context/RobotContext";
import Panel from "../../../components/ui/Panel";
import SectionHeading from "../../../components/ui/SectionHeading";
export default function RecentLogs() {
  const { logs } = useRobot();
  return (
    <Panel>
      <SectionHeading
        icon={Flame}
        title="Recent fire logs"
        action={
          <Link
            to="/logs"
            className="flex items-center gap-1 text-[11px] font-semibold text-orange-300"
          >
            View all <ChevronRight size={14} />
          </Link>
        }
      />
      <div className="space-y-4">
        {logs.slice(0, 4).map((log) => (
          <div key={log.id} className="flex items-center gap-3">
            <span
              className={`h-2 w-2 rounded-full ${log.type === "success" ? "bg-emerald-400" : log.type === "detected" || log.type === "danger" ? "bg-red-400" : "bg-sky-400"}`}
            />
            <div className="min-w-0 flex-1">
              <p className="truncate text-xs font-semibold text-slate-200">
                {log.title}
              </p>
              <p className="text-[10px] text-slate-500">
                {log.date} · {log.time}
              </p>
            </div>
            <ChevronRight size={14} className="text-slate-600" />
          </div>
        ))}
      </div>
    </Panel>
  );
}
