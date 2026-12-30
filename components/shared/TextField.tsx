"use client";

import type { InputHTMLAttributes } from "react";

type TextFieldProps = Omit<InputHTMLAttributes<HTMLInputElement>, "onChange"> & {
  label: string;
  id: string;
  onChange?: (value: string) => void;
};

export function TextField({
  label,
  id,
  onChange,
  readOnly,
  className = "",
  ...inputProps
}: TextFieldProps) {
  return (
    <label htmlFor={id} className="flex min-w-0 flex-col gap-2 text-[15px] font-medium">
      {label}
      <input
        id={id}
        readOnly={readOnly}
        onChange={(e) => onChange?.(e.target.value)}
        className={`min-h-12 w-full box-border rounded-xl border border-[#d5d8df] px-3.5 text-base text-[#0d0f14] placeholder:text-[#8a8d94] focus:border-[#1565e8] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1565e8]/30 ${
          readOnly ? "bg-[#f1f0f5] text-[#555]" : "bg-white"
        } ${className}`}
        {...inputProps}
      />
    </label>
  );
}
