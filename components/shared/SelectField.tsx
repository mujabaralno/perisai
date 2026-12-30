"use client";

type Option = {
  value: string;
  label: string;
};

type SelectFieldProps = {
  id: string;
  label: string;
  options: Option[];
  value: string;
  onChange?: (value: string) => void;
  className?: string;
};

export function SelectField({ id, label, options, value, onChange, className = "" }: SelectFieldProps) {
  return (
    <label htmlFor={id} className="flex flex-col gap-2 text-[15px] font-medium">
      {label}
      <select
        id={id}
        value={value}
        onChange={(e) => onChange?.(e.target.value)}
        className={`min-h-12 w-full box-border rounded-xl border border-[#d5d8df] bg-white px-3.5 text-base text-[#0d0f14] focus:border-[#1565e8] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1565e8]/30 ${className}`}
      >
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
    </label>
  );
}
