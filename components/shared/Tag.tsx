import type { ReactNode } from "react";

type TagProps = {
  children: ReactNode;
  className?: string;
};

export function Tag({ children, className = "" }: TagProps) {
  return (
    <span className={`rounded-full bg-[#f0f1f5] px-3 py-1.5 text-sm ${className}`}>
      {children}
    </span>
  );
}
