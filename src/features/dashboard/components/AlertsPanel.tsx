import { AlertTriangle, Bell, CheckCircle2, X } from "lucide-react";
import { useRobot } from "../../../context/RobotContext";
import Panel from "../../../components/ui/Panel";
import SectionHeading from "../../../components/ui/SectionHeading";
export default function AlertsPanel() {
  const { alerts, dismissAlert } = useRobot();
  return (
    <Panel>
      <SectionHeading
        icon={Bell}
        title="Alerts & warnings"
        action={
          <span className="text-[10px] text-slate-500">
            {alerts.length} active
          </span>
        }
      />
      {alerts.length === 0 ? (
        <div className="flex items-center gap-2 py-4 text-xs text-emerald-300">
          <CheckCircle2 size={18} />
          All clear. No active alerts.
        </div>
      ) : (
        <div className="space-y-3">
          {alerts.map((alert) => (
            <div
              key={alert.id}
              className="flex gap-3 rounded-xl border border-slate-800 bg-slate-900/50 p-3"
            >
              <AlertTriangle
                className={
                  alert.tone === "danger" ? "text-red-400" : "text-amber-400"
                }
                size={18}
              />
              <div className="min-w-0 flex-1">
                <b className="text-xs text-slate-200">{alert.title}</b>
                <p className="mt-1 text-[10px] leading-relaxed text-slate-500">
                  {alert.text}
                </p>
                <small className="text-[9px] text-slate-600">
                  {alert.time}
                </small>
              </div>
              <button
                onClick={() => dismissAlert(alert.id)}
                aria-label="Dismiss alert"
                className="self-start text-slate-500 hover:text-white"
              >
                <X size={15} />
              </button>
            </div>
          ))}
        </div>
      )}
    </Panel>
  );
}
