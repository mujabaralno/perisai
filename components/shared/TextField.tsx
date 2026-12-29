import type { InputHTMLAttributes } from "react";

type TextFieldProps = Omit<InputHTMLAttributes<HTMLInputElement>, "onChange"> & {
  label: string;
  id: string;
  onChange?: (value: string) => void;
};

export function TextField({ label, id, onChange, className = "", ...inputProps }: TextFieldProps) {
  return (
    <label htmlFor={id} className="flex flex-col gap-2 text-[15px] font-medium">
      {label}
      <input
        id={id}
        onChange={(e) => onChange?.(e.target.value)}
        className={`min-h-12 w-full box-border rounded-xl border border-[#d5d8df] bg-white px-3.5 text-base text-[#0d0f14] placeholder:text-[#8a8d94] focus:border-[#1565e8] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1565e8]/30 ${className}`}
        {...inputProps}
      />
    </label>
  );
}
