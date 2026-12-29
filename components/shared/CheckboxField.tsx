import type { ReactNode } from "react";

type CheckboxFieldProps = {
  id: string;
  checked: boolean;
  onChange: (checked: boolean) => void;
  children: ReactNode;
};

export function CheckboxField({ id, checked, onChange, children }: CheckboxFieldProps) {
  return (
    <label
      htmlFor={id}
      className="flex min-h-11 flex-row items-center gap-2.5 text-[15px] font-normal"
    >
      <input
        id={id}
        type="checkbox"
        checked={checked}
        onChange={(e) => onChange(e.target.checked)}
        className="h-5 w-5 min-h-0 cursor-pointer accent-[#1565e8]"
        required
      />
      {children}
    </label>
  );
}
