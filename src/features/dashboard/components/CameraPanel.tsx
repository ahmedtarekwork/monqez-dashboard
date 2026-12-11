import { CircleDot, Info, Video } from "lucide-react";
import Panel from "../../../components/ui/Panel";
import SectionHeading from "../../../components/ui/SectionHeading";
export default function CameraPanel() {
  return (
    <Panel>
      <SectionHeading
        icon={Video}
        title="Live camera"
        action={
          <span className="flex items-center gap-1.5 text-[10px] font-bold tracking-wider text-red-300">
            <i className="h-1.5 w-1.5 animate-pulse rounded-full bg-red-400" />
            LIVE FEED
          </span>
        }
      />
      <div className="max-w-full relative flex aspect-video min-h-52 items-end overflow-hidden rounded-xl border border-slate-700 bg-[radial-gradient(ellipse_at_50%_85%,rgba(249,115,22,.32),transparent_35%),linear-gradient(145deg,#18263a,#090f1b)]">
        <div
          className="absolute inset-0 opacity-30"
          style={{
            backgroundImage:
              "linear-gradient(rgba(148,163,184,.15) 1px,transparent 1px),linear-gradient(90deg,rgba(148,163,184,.15) 1px,transparent 1px)",
            backgroundSize: "28px 28px",
          }}
        />
        <div className="absolute bottom-0 left-1/2 h-28 w-24 -translate-x-1/2 rounded-t-full bg-gradient-to-t from-orange-600 via-orange-400 to-yellow-200 blur-[2px]" />
        <div className="absolute bottom-0 left-[38%] h-16 w-12 rounded-t-full bg-orange-500 blur-sm" />
        <div className="absolute bottom-0 left-[55%] h-20 w-14 rounded-t-full bg-amber-300 blur-sm" />
        <div className="absolute left-4 top-4 flex items-center gap-2 rounded-lg bg-black/40 px-3 py-2 text-[10px] text-slate-200">
          <CircleDot size={11} /> CAM-01 / ESP32-CAM
        </div>
        <span className="absolute right-4 top-4 rounded-lg bg-black/40 px-3 py-2 text-[10px] text-slate-300">
          720P · 24 FPS
        </span>
        <span className="absolute bottom-4 left-4 rounded-md bg-red-500/20 px-2 py-1 text-[9px] font-bold tracking-widest text-red-200">
          FIRE TARGET
        </span>
        <span className="absolute bottom-4 right-4 text-[10px] text-slate-300">
          Demo camera preview
        </span>
      </div>
      <p className="mt-3 flex items-center gap-2 text-[11px] text-slate-500">
        <Info size={13} /> Connect your ESP32-CAM stream URL to display the real
        camera feed.
      </p>
    </Panel>
  );
}
