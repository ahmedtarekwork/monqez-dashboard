import type { MouseEventHandler } from "react";
import { NavLink } from "react-router-dom";
import { Activity, ClipboardList, Home, Settings, Wifi, X } from "lucide-react";

type Props = {
  open: boolean;
  onClose: MouseEventHandler<HTMLButtonElement | HTMLAnchorElement>;
};

const links = [
  { to: "/", label: "Dashboard", icon: Home },
  { to: "/logs", label: "Fire Logs", icon: ClipboardList },
  { to: "/sensors", label: "Sensors", icon: Activity },
  { to: "/settings", label: "Settings", icon: Settings },
];
export default function Sidebar({ open, onClose }: Props) {
  return (
    <>
      <button
        aria-label="Close navigation overlay"
        onClick={onClose}
        className={`fixed inset-0 z-40 bg-black/70 backdrop-blur-sm transition-opacity md:hidden ${open ? "visible opacity-100" : "invisible pointer-events-none opacity-0"}`}
      />
      <aside
        className={`fixed inset-y-0 left-0 z-50 flex w-[270px] flex-col border-r border-slate-800 bg-[#0e192a] px-5 py-6 transition-transform duration-300 md:translate-x-0 ${open ? "translate-x-0" : "-translate-x-full"}`}
      >
        <div className="mb-12 flex items-start justify-between">
          <div>
            <div className="flex items-center gap-3">
              <img
                src="./fire_rescue.webp"
                alt="logo"
                className="max-w-full w-[75px] border-2 border-orange-400 rounded-full"
              />
              <p className="text-2xl font-black tracking-tight text-white">
                Fire<span className="text-orange-400">Guard</span>
              </p>
            </div>
            <p className="ml-1 mt-2 text-[9px] font-bold tracking-[.22em] text-slate-500">
              SMART FIREFIGHTING ROBOT
            </p>
          </div>
          <button
            onClick={onClose}
            aria-label="Close sidebar"
            className="rounded-lg p-2 text-slate-400 hover:bg-slate-800 hover:text-white md:hidden"
          >
            <X size={20} />
          </button>
        </div>
        <p className="mb-3 px-3 text-[10px] font-bold tracking-[.2em] text-slate-600">
          WORKSPACE
        </p>
        <nav className="space-y-1">
          {links.map(({ to, label, icon: Icon }) => (
            <NavLink
              key={to}
              end={to === "/"}
              to={to}
              onClick={onClose}
              className={({ isActive }) =>
                `flex items-center gap-3 rounded-xl px-3 py-3 text-sm font-semibold transition ${isActive ? "bg-orange-500/10 text-orange-300 ring-1 ring-orange-500/20" : "text-slate-400 hover:bg-slate-800/70 hover:text-white"}`
              }
            >
              <Icon size={18} />
              {label}
            </NavLink>
          ))}
        </nav>
        <div className="mt-auto">
          <div className="rounded-xl border border-emerald-500/15 bg-emerald-500/5 p-4">
            <div className="mb-2 flex items-center gap-2 text-xs font-bold text-emerald-300">
              <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-400" />
              System connected
            </div>
            <p className="flex items-center gap-2 text-xs text-slate-400">
              <Wifi size={13} /> Arduino link active
            </p>
            <p className="mt-2 text-[10px] text-slate-600">
              Last update: just now
            </p>
          </div>
          <div className="mt-5 flex items-center gap-3 border-t border-slate-800 pt-5">
            <div className="grid h-9 w-9 place-items-center rounded-full bg-slate-700 text-xs font-bold">
              FG
            </div>
            <div>
              <p className="text-xs font-bold text-slate-200">Operator</p>
              <p className="text-[10px] text-slate-500">Control station</p>
            </div>
          </div>
        </div>
      </aside>
    </>
  );
}
