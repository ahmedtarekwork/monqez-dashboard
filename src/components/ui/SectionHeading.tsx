// types
import type { ReactNode } from "react";
import type { LucideIcon } from "lucide-react";

type Props = {
  icon: LucideIcon;
  title: string;
  action?: ReactNode;
};

export default function SectionHeading({ icon: Icon, title, action }: Props) {
  return (
    <div className="mb-5 flex items-center justify-between gap-3">
      <h2 className="flex items-center gap-2 text-sm font-bold text-slate-100">
        <Icon size={17} className="text-orange-400" />
        {title}
      </h2>
      {action}
    </div>
  );
}
