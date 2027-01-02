"use client";

import Link from "next/link";
import type { ReactNode } from "react";

type ButtonVariant = "primary" | "secondary";
type ButtonSize = "md" | "lg" | "xl";

const base =
  "inline-flex items-center justify-center rounded-[14px] border-2 border-b-[6px] font-medium transition active:translate-y-[3px] active:border-b-[3px] disabled:cursor-not-allowed disabled:opacity-60";

const variants: Record<ButtonVariant, string> = {
  primary:
    "border-[#4a2aae] bg-[linear-gradient(#7b59f1,#6741ef)] text-white",
  secondary: "border-[#d3d0de] bg-white text-[#14121c]",
};

const sizes: Record<ButtonSize, string> = {
  md: "min-h-12 px-6",
  lg: "min-h-14 px-9",
  xl: "min-h-[54px] px-6",
};

type CommonProps = {
  variant?: ButtonVariant;
  size?: ButtonSize;
  className?: string;
  children: ReactNode;
};

type ButtonAsLink = CommonProps & { href: string };
type ButtonAsButton = CommonProps & {
  href?: undefined;
  type?: "button" | "submit" | "reset";
  disabled?: boolean;
  onClick?: () => void;
  name?: string;
  value?: string;
};

export function Button(props: ButtonAsLink | ButtonAsButton) {
  const { variant = "primary", size = "md", className = "", children } = props;
  const classes = `${base} ${variants[variant]} ${sizes[size]} ${className}`;

  if (props.href !== undefined) {
    return (
      <Link href={props.href} className={classes}>
        {children}
      </Link>
    );
  }

  const { type = "button", disabled, onClick, name, value } = props;
  return (
    <button
      type={type}
      disabled={disabled}
      onClick={onClick}
      name={name}
      value={value}
      className={classes}
    >
      {children}
    </button>
  );
}
