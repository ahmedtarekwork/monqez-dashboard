import { useState } from "react";
import { Gauge, Radio } from "lucide-react";
import { useRobot } from "../../../context/RobotContext";
import Panel from "../../../components/ui/Panel";
import SectionHeading from "../../../components/ui/SectionHeading";
import Button from "../../../components/ui/Button";

type FieldProps = {
  label: string;
  defaultValue: string;
  type?: string;
};

const Field = ({ label, defaultValue, type = "text" }: FieldProps) => (
  <label className="block space-y-2 text-xs font-semibold text-slate-300">
    {label}
    <input
      type={type}
      defaultValue={defaultValue}
      className="w-full rounded-xl border border-slate-700 bg-slate-900 px-3 py-3 text-sm text-white outline-none transition focus:border-orange-400"
    />
  </label>
);

export default function SettingsPage() {
  const { addLog } = useRobot();
  const [saved, setSaved] = useState("");
  const save = (message: string, detail: string) => {
    addLog(message, detail);
    setSaved(message);
  };
  return (
    <div className="space-y-6">
      <div>
        <p className="text-[10px] font-bold tracking-[.2em] text-slate-500">
          SYSTEM CONFIGURATION
        </p>
        <h2 className="mt-2 text-2xl font-extrabold text-white">Settings</h2>
        <p className="mt-1 text-sm text-slate-400">
          Configure the dashboard connection and safety thresholds.
        </p>
      </div>
      <div className="grid gap-5 xl:grid-cols-2">
        <Panel>
          <SectionHeading icon={Radio} title="Device connection" />
          <div className="space-y-4">
            <Field
              label="Arduino API endpoint"
              defaultValue="http://192.168.1.100"
            />
            <Field
              label="ESP32-CAM stream URL"
              defaultValue="http://192.168.1.101/stream"
            />
            <p className="text-[10px] leading-relaxed text-slate-500">
              Connection fields are placeholders until the hardware API is
              ready.
            </p>
            <Button
              variant="primary"
              onClick={() =>
                save(
                  "Connection settings saved",
                  "Demo settings were saved locally in the current UI state.",
                )
              }
            >
              Save settings
            </Button>
          </div>
        </Panel>
        <Panel>
          <SectionHeading icon={Gauge} title="Safety thresholds" />
          <div className="space-y-4">
            <Field
              label="Low battery alert (%)"
              defaultValue="20"
              type="number"
            />
            <Field
              label="Low water alert (%)"
              defaultValue="20"
              type="number"
            />
            <Field
              label="Obstacle distance (cm)"
              defaultValue="25"
              type="number"
            />
            <p className="text-[10px] leading-relaxed text-slate-500">
              Thresholds shown here are editable UI examples.
            </p>
            <Button
              variant="primary"
              onClick={() =>
                save(
                  "Safety thresholds updated",
                  "Threshold values were updated in the demo interface.",
                )
              }
            >
              Save thresholds
            </Button>
          </div>
        </Panel>
      </div>
      {saved && (
        <p role="status" className="text-xs text-emerald-300">
          {saved} (demo only)
        </p>
      )}
    </div>
  );
}
