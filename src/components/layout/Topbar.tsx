import { Bell, Menu } from "lucide-react";
import { useLocation } from "react-router-dom";
import { useRobot } from "../../context/RobotContext";
import type { MouseEventHandler } from "react";

type Props = {
  onMenu: MouseEventHandler<HTMLButtonElement>;
};

const titles = {
  "/": "Command Center",
  "/logs": "Fire Logs",
  "/sensors": "Sensors",
  "/settings": "Settings",
};

export default function Topbar({ onMenu }: Props) {
  const { alerts } = useRobot();
  const { pathname } = useLocation();

  return (
    <header className="sticky top-0 z-30 flex h-[86px] items-center justify-between border-b border-slate-800/80 bg-ink/90 px-4 backdrop-blur-xl sm:px-7 lg:px-9">
      <div className="flex items-center gap-3">
        <button
          onClick={onMenu}
          aria-label="Open navigation"
          className="rounded-xl border border-slate-700 p-2.5 text-slate-300 hover:bg-slate-800 md:hidden"
        >
          <Menu size={19} />
        </button>
        <div>
          <h1 className="text-xl font-bold text-white">
            {titles[pathname as keyof typeof titles] || "Command Center"}
          </h1>
        </div>
      </div>
      <div className="flex items-center gap-3 sm:gap-5">
        <span className="hidden items-center gap-2 text-xs font-semibold text-emerald-300 sm:flex">
          <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-400" />
          Robot online
        </span>
        <button
          title="Notifications"
          className="relative rounded-xl border border-slate-700 p-2.5 text-slate-300"
        >
          <Bell size={18} />
          {alerts.length > 0 && (
            <span className="absolute -right-1 -top-1 grid h-4 min-w-4 place-items-center rounded-full bg-orange-500 px-1 text-[9px] font-bold text-white">
              {alerts.length}
            </span>
          )}
        </button>
        <div className="grid h-9 w-9 place-items-center rounded-full border border-orange-500/30 bg-orange-500/10 text-xs font-black text-orange-300">
          OP
        </div>
      </div>
    </header>
  );
}
