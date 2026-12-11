import { ClipboardList, RotateCcw } from "lucide-react";
import { useRobot } from "../../../context/RobotContext";
import { initialLogs } from "../../../data/robotData";
import Panel from "../../../components/ui/Panel";
import SectionHeading from "../../../components/ui/SectionHeading";
import Button from "../../../components/ui/Button";
import StatusBadge from "../../../components/ui/StatusBadge";
export default function FireLogsPage() {
  const { logs, setLogs } = useRobot();
  const incidents = logs.filter((log) => log.type === "detected").length;
  const resolved = logs.filter((log) => log.type === "success").length;
  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-[10px] font-bold tracking-[.2em] text-slate-500">
            INCIDENT MANAGEMENT
          </p>
          <h2 className="mt-2 text-2xl font-extrabold text-white">
            Fire history
          </h2>
          <p className="mt-1 text-sm text-slate-400">
            Every detected fire and robot response in one place.
          </p>
        </div>
        <Button onClick={() => setLogs(initialLogs)}>
          <RotateCcw size={15} />
          Reset demo logs
        </Button>
      </div>
      <div className="grid gap-3 sm:grid-cols-3">
        {[
          ["TOTAL INCIDENTS", incidents],
          ["SUCCESSFUL RESPONSES", resolved],
          ["RECENT ACTIVITY", logs.length],
        ].map(([label, value]) => (
          <div
            key={label}
            className="rounded-2xl border border-slate-800 bg-panel p-5"
          >
            <p className="text-[10px] font-bold tracking-wider text-slate-500">
              {label}
            </p>
            <b className="mt-2 block text-3xl text-white">{value}</b>
          </div>
        ))}
      </div>
      <Panel>
        <SectionHeading icon={ClipboardList} title="Incident records" />
        {logs.length === 0 ? (
          <p className="py-8 text-center text-sm text-slate-500">
            No incidents recorded yet.
          </p>
        ) : (
          <div className="divide-y divide-slate-800">
            {logs.map((log) => (
              <div
                key={log.id}
                className="flex flex-wrap items-center gap-3 py-4 first:pt-0"
              >
                <span
                  className={`h-2.5 w-2.5 rounded-full ${log.type === "success" ? "bg-emerald-400" : log.type === "detected" || log.type === "danger" ? "bg-red-400" : "bg-sky-400"}`}
                />
                <div className="min-w-0 flex-1">
                  <b className="text-sm text-slate-100">{log.title}</b>
                  <p className="mt-1 text-xs text-slate-400">{log.detail}</p>
                  <small className="mt-1 block text-[10px] text-slate-600">
                    {log.date} · {log.time}
                  </small>
                </div>
                <StatusBadge tone={log.type}>
                  {log.type === "success"
                    ? "Resolved"
                    : log.type === "detected"
                      ? "Detected"
                      : log.type === "danger"
                        ? "Emergency"
                        : "Action"}
                </StatusBadge>
              </div>
            ))}
          </div>
        )}
      </Panel>
    </div>
  );
}
