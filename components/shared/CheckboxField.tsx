import type { ComponentPropsWithoutRef, ReactNode } from "react";

type CheckboxFieldProps = Omit<ComponentPropsWithoutRef<"input">, "type" | "children"> & {
  id: string;
  children: ReactNode;
};

export function CheckboxField({ id, children, ...props }: CheckboxFieldProps) {
  return (
    <label htmlFor={id} className="flex items-center gap-2">
      <input id={id} type="checkbox" {...props} />
      <span>{children}</span>
    </label>
  );
}