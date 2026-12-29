import type { ReactNode } from "react";

type CheckItemProps = {
  children: ReactNode;
  className?: string;
};

export function CheckItem({ children, className = "" }: CheckItemProps) {
  return (
    <div className={`flex gap-3 ${className}`}>
      <span aria-hidden="true">✓</span>
      {children}
    </div>
  );
}
