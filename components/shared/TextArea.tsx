"use client";

import type { TextareaHTMLAttributes } from "react";

type TextAreaProps = Omit<TextareaHTMLAttributes<HTMLTextAreaElement>, "onChange"> & {
  label: string;
  id: string;
  onChange?: (value: string) => void;
};

export function TextArea({ label, id, onChange, className = "", ...props }: TextAreaProps) {
  return (
    <label htmlFor={id} className="flex min-w-0 flex-col gap-2 text-[15px] font-medium">
      {label}
      <textarea
        id={id}
        onChange={(e) => onChange?.(e.target.value)}
        className={`min-h-24 w-full box-border resize-y rounded-xl border border-[#d5d8df] bg-white px-3.5 py-3 text-base text-[#0d0f14] placeholder:text-[#8a8d94] focus:border-[#1565e8] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1565e8]/30 ${className}`}
        {...props}
      />
    </label>
  );
}
