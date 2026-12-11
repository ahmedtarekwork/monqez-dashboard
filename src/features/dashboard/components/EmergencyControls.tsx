import {
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  ArrowUp,
  Droplets,
  Power,
  ShieldAlert,
} from "lucide-react";
import { useRobot } from "../../../context/RobotContext";
import Panel from "../../../components/ui/Panel";
import SectionHeading from "../../../components/ui/SectionHeading";
import Button from "../../../components/ui/Button";

export default function EmergencyControls() {
  const {
    stopped,
    autonomous,
    spraying,
    emergencyStop,
    resume,
    control,
    setSpraying,
    addLog,
  } = useRobot();
  // const move = (direction) => control(direction);
  return (
    <Panel>
      <SectionHeading icon={ShieldAlert} title="Emergency controls" />
      <div className="grid gap-6 sm:grid-cols-2">
        <div className="flex flex-col items-center justify-center">
          <button
            onClick={stopped ? resume : emergencyStop}
            aria-label={stopped ? "Resume robot" : "Emergency stop"}
            className={`grid h-24 w-24 place-items-center rounded-full border-[7px] transition hover:scale-105 ${stopped ? "border-emerald-500/30 bg-emerald-500 text-white" : "border-red-500/20 bg-red-500 text-white shadow-[0_0_35px_rgba(239,68,68,.2)]"}`}
          >
            {stopped ? (
              <Power size={34} />
            ) : (
              <span className="h-8 w-8 rounded-md bg-white" />
            )}
          </button>
          <b className="mt-3 text-sm text-white">
            {stopped ? "System stopped" : "Emergency stop"}
          </b>
          <small className="mt-1 text-[10px] text-slate-500">
            {stopped ? "Press to resume" : "Stops robot commands"}
          </small>
        </div>
        <div className="flex flex-col items-center gap-2">
          <button
            disabled={stopped || autonomous}
            onClick={() => control("forward")}
            className="direction-key"
          >
            <ArrowUp />
          </button>
          <div className="flex gap-2">
            <button
              disabled={stopped || autonomous}
              onClick={() => control("left")}
              className="direction-key"
            >
              <ArrowLeft />
            </button>
            <button
              disabled={stopped || autonomous}
              onClick={() => control("right")}
              className="direction-key"
            >
              <ArrowRight />
            </button>
          </div>
          <button
            disabled={stopped || autonomous}
            onClick={() => control("backward")}
            className="direction-key"
          >
            <ArrowDown />
          </button>
        </div>
      </div>
      <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-slate-800 pt-4">
        <span className="text-[10px] text-slate-500">
          {autonomous
            ? "Manual controls locked in auto mode"
            : "Manual controls enabled"}
        </span>
        <Button
          disabled={stopped}
          variant={spraying ? "danger" : "primary"}
          onClick={() => {
            setSpraying(!spraying);
            addLog(
              spraying ? "Water pump stopped" : "Water pump activated",
              "Pump state changed manually.",
            );
          }}
        >
          {spraying ? "Stop pump" : "Start pump"} <Droplets size={14} />
        </Button>
      </div>
    </Panel>
  );
}
