import type { HTMLAttributes } from "react";

type CardVariant = "default" | "outline";
type CardPadding = "none" | "sm" | "md" | "lg";

const paddings: Record<CardPadding, string> = {
  none: "",
  sm: "p-3.5",
  md: "p-5",
  lg: "p-8",
};

const variants: Record<CardVariant, string> = {
  default: "bg-white shadow-[0_12px_30px_rgba(20,40,80,0.09)]",
  outline: "border-2 border-dashed border-[#cfd3dc] bg-white",
};

type CardProps = HTMLAttributes<HTMLDivElement> & {
  variant?: CardVariant;
  padding?: CardPadding;
};

export function Card({
  variant = "default",
  padding = "md",
  className = "",
  children,
  ...rest
}: CardProps) {
  return (
    <div
      className={`rounded-[18px] ${variants[variant]} ${paddings[padding]} ${className}`}
      {...rest}
    >
      {children}
    </div>
  );
}
