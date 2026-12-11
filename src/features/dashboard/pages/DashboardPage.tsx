import { useRobot } from "../../../context/RobotContext";
import { Battery, Bot, Cloud, Droplets, Thermometer } from "lucide-react";
import MetricCard from "../components/MetricCard";
import CameraPanel from "../components/CameraPanel";
import RobotStatusPanel from "../components/RobotStatusPanel";
import MapPanel from "../components/MapPanel";
import EmergencyControls from "../components/EmergencyControls";
import SensorPreview from "../components/SensorPreview";
import AlertsPanel from "../components/AlertsPanel";
import RecentLogs from "../components/RecentLogs";

export default function DashboardPage() {
  const { autonomous, setAutonomous, stopped, addLog, setLastAction } =
    useRobot();
  const toggleMode = () => {
    const next = !autonomous;
    setAutonomous(next);
    setLastAction(
      next ? "Autonomous navigation enabled." : "Manual control enabled.",
    );
    addLog(
      next ? "Autonomous mode enabled" : "Manual mode enabled",
      "Operating mode changed from dashboard.",
    );
  };
  return (
    <div className="space-y-7">
      <div className="flex flex-col justify-between gap-5 xl:flex-row xl:items-center">
        <div>
          <p className="text-[13px] font-bold tracking-[.2em] text-slate-500">
            {new Date().toDateString()}
          </p>
          <h2 className="mt-2 text-2xl font-extrabold text-white">
            <Bot />
            Robot overview
          </h2>
          <p className="mt-1 text-sm text-slate-400">
            Monitor your firefighting robot and its environment.
          </p>
        </div>
        <div className="flex items-center justify-between gap-4 rounded-2xl border border-slate-800 bg-panel px-4 py-3 sm:min-w-[270px]">
          <span className="flex items-center gap-3">
            <span className="grid h-9 w-9 place-items-center rounded-xl bg-orange-400/10 text-orange-300">
              <Bot size={18} />
            </span>
            <span>
              <small className="block text-[9px] font-bold tracking-wider text-slate-500">
                OPERATION MODE
              </small>
              <b className="text-sm text-white">
                {stopped
                  ? "Emergency stopped"
                  : autonomous
                    ? "Autonomous"
                    : "Manual"}
              </b>
            </span>
          </span>
          <button
            disabled={stopped}
            onClick={toggleMode}
            aria-label="Toggle operation mode"
            className={`relative h-6 w-11 rounded-full transition ${autonomous ? "bg-emerald-500" : "bg-slate-700"}`}
          >
            <span
              className={`absolute top-1 h-4 w-4 rounded-full bg-white transition-all ${autonomous ? "left-6" : "left-1"}`}
            />
          </button>
        </div>
      </div>
      <section className="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-5">
        <MetricCard
          icon={Battery}
          label="Battery level"
          value="72%"
          sub="Healthy"
          color="green"
          percent={72}
        />
        <MetricCard
          icon={Droplets}
          label="Water tank"
          value="68%"
          sub="Good"
          color="blue"
          percent={68}
        />
        <MetricCard
          icon={Thermometer}
          label="Ambient temperature"
          value="34°C"
          sub="DHT22"
          color="orange"
        />
        <MetricCard
          icon={Thermometer}
          label="Surface temperature"
          value="42°C"
          sub="MLX90614"
          color="purple"
        />
        <MetricCard
          icon={Cloud}
          label="Smoke & gas"
          value="Normal"
          sub="MQ-2"
          color="green"
        />
      </section>
      <section className="grid grid-cols-1 items-start gap-5 2xl:grid-cols-2">
        <div className="space-y-5">
          <CameraPanel />
          <MapPanel />
          <EmergencyControls />
        </div>
        <div className="space-y-5">
          <RobotStatusPanel />
          <SensorPreview />
          <AlertsPanel />
          <RecentLogs />
        </div>
      </section>
    </div>
  );
}
