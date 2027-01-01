"use client";

import type { ReactNode } from "react";

type OptionCardProps = {
  name: string;
  value: string;
  checked: boolean;
  onChange: (value: string) => void;
  children: ReactNode;
};

export function OptionCard({ name, value, checked, onChange, children }: OptionCardProps) {
  return (
    <label
      className={`flex min-h-11 cursor-pointer flex-row items-start gap-3 rounded-2xl border-2 p-4 ${
        checked ? "border-[#6741ef] bg-[#f5f2ff]" : "border-[#e3e1ea] bg-white"
      }`}
    >
      <input
        type="radio"
        name={name}
        value={value}
        checked={checked}
        onChange={() => onChange(value)}
        className="h-5 w-5 min-h-0 flex-none accent-[#6741ef]"
        required
      />
      <span className="min-w-0">{children}</span>
    </label>
  );
}
