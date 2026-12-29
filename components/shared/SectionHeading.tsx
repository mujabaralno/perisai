import type { ReactNode } from "react";
import { Pill } from "./Pill";

type SectionHeadingProps = {
  eyebrow?: string;
  title: ReactNode;
  description?: ReactNode;
};

export function SectionHeading({ eyebrow, title, description }: SectionHeadingProps) {
  return (
    <div className="flex flex-col items-center gap-3 text-center">
      {eyebrow ? <Pill>{eyebrow}</Pill> : null}
      <h2 className="m-0 text-center text-[clamp(32px,4vw,48px)] font-medium leading-[1.15]">
        {title}
      </h2>
      {description ? (
        <p className="max-w-2xl text-center text-[#555] leading-[1.6]">{description}</p>
      ) : null}
    </div>
  );
}
