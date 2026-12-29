import type { ReactNode } from "react";

type StickyNoteProps = {
  children: ReactNode;
  className?: string;
};

export function StickyNote({ children, className = "" }: StickyNoteProps) {
  return (
    <div
      className={`font-hand rounded-[2px] bg-[#fdf08a] px-5 py-7 text-left text-[24px] leading-[1.15] shadow-[0_14px_24px_rgba(0,0,0,0.1)] ${className}`}
    >
      {children}
    </div>
  );
}
