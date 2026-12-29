import type { ReactNode } from "react";

type IconBubbleTone = "light" | "blue" | "dark";

const tones: Record<IconBubbleTone, string> = {
  light: "bg-white",
  blue: "bg-[#1565e8]",
  dark: "bg-[#17191f]",
};

type IconBubbleProps = {
  children: ReactNode;
  tone?: IconBubbleTone;
  className?: string;
};

export function IconBubble({ children, tone = "light", className = "" }: IconBubbleProps) {
  return (
    <div
      className={`flex h-[72px] w-[72px] items-center justify-center rounded-[18px] shadow-[0_12px_30px_rgba(20,40,80,0.09)] ${tones[tone]} ${className}`}
    >
      {children}
    </div>
  );
}
