import type { ReactNode } from "react";

type FeatureShowcaseRowProps = {
  title: string;
  description: string;
  reverse?: boolean;
  children: ReactNode;
};

export function FeatureShowcaseRow({
  title,
  description,
  reverse = false,
  children,
}: FeatureShowcaseRowProps) {
  return (
    <div
      className={`flex flex-wrap gap-8 ${
        reverse ? "flex-row-reverse flex-wrap-reverse" : "flex-row"
      } items-center`}
    >
      <div className="min-w-0 flex-1 basis-[320px] p-4">
        <h3 className="text-[32px] font-medium leading-tight">{title}</h3>
        <p className="mt-3 text-[18px] leading-[1.6] text-[#555]">{description}</p>
      </div>

      <div className="flex min-h-[300px] min-w-0 flex-1 basis-[380px] flex-col justify-center rounded-[24px] bg-[linear-gradient(#22c3f7,#bfeafd)] p-8">
        {children}
      </div>
    </div>
  );
}
