import { Activity, ChevronRight } from "lucide-react";
import { Link } from "react-router-dom";
import { sensors } from "../../../data/robotData";
import Panel from "../../../components/ui/Panel";
import SectionHeading from "../../../components/ui/SectionHeading";
export default function SensorPreview() {
  return (
    <Panel>
      <SectionHeading
        icon={Activity}
        title="Sensor readings"
        action={
          <Link
            to="/sensors"
            className="flex items-center gap-1 text-[11px] font-semibold text-orange-300 hover:text-orange-200"
          >
            All sensors <ChevronRight size={14} />
          </Link>
        }
      />
      <div className="space-y-4">
        {sensors.slice(0, 7).map(({ name, model, value, tone, icon: Icon }) => (
          <div key={name} className="flex items-center gap-3">
            <span
              className={`grid h-8 w-8 place-items-center rounded-lg ${tone === "danger" ? "bg-red-400/10 text-red-300" : "bg-slate-800 text-slate-300"}`}
            >
              <Icon size={15} />
            </span>
            <div className="min-w-0 flex-1">
              <p className="truncate text-xs font-semibold text-slate-200">
                {name}
              </p>
              <p className="text-[10px] text-slate-500">{model}</p>
            </div>
            <b className="text-xs text-slate-300">{value}</b>
          </div>
        ))}
      </div>
    </Panel>
  );
}
