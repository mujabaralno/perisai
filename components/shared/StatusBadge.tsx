import type { ReactNode } from "react";

type StatusBadgeTone = "warning" | "success" | "info" | "process" | "danger" | "neutral";

const tones: Record<StatusBadgeTone, string> = {
  warning: "bg-[#fff0bd] text-[#6b4a00]",
  success: "bg-[#e3f5e8] text-[#1d6b34]",
  info: "bg-[#eee9ff] text-[#4a2aae]",
  process: "bg-[#e3f2ff] text-[#0b4a9e]",
  danger: "bg-[#fde8e7] text-[#b3261e]",
  neutral: "bg-[#eeeef2] text-[#555]",
};

type StatusBadgeProps = {
  tone?: StatusBadgeTone;
  children: ReactNode;
  className?: string;
};

export function StatusBadge({ tone = "neutral", children, className = "" }: StatusBadgeProps) {
  return (
    <span
      className={`inline-block rounded-full px-4 py-2 text-sm font-semibold ${tones[tone]} ${className}`}
    >
      {children}
    </span>
  );
}
