import type { ReactNode } from "react";

type PillProps = {
  children: ReactNode;
  className?: string;
};

export function Pill({ children, className = "" }: PillProps) {
  return (
    <span
      className={`inline-block rounded-full bg-white px-4 py-2 text-sm text-[#555] shadow-[0_6px_16px_rgba(0,0,0,0.08)] ${className}`}
    >
      {children}
    </span>
  );
}
