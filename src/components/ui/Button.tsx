import type { ButtonHTMLAttributes, ReactNode } from "react";

const variants = {
  primary: "bg-orange-500 text-white hover:bg-orange-400 shadow-glow",
  secondary:
    "border border-slate-700 bg-slate-800/70 text-slate-200 hover:bg-slate-700",
  ghost: "text-slate-400 hover:bg-slate-800 hover:text-white",
  danger: "bg-red-500 text-white hover:bg-red-400",
};
type Props = {
  children: ReactNode;
  variant?: keyof typeof variants;
} & ButtonHTMLAttributes<HTMLButtonElement>;

export default function Button({
  children,
  variant = "secondary",
  className = "",
  ...props
}: Props) {
  return (
    <button
      className={`inline-flex items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold transition disabled:cursor-not-allowed disabled:opacity-40 ${variants[variant]} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}
