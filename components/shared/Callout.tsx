import type { ReactNode } from "react";

type CalloutProps = {
  children: ReactNode;
  className?: string;
};

export function Callout({ children, className = "" }: CalloutProps) {
  return (
    <div className={`rounded-[18px] bg-[#fdf08a] p-7 text-center ${className}`}>
      {children}
    </div>
  );
}
