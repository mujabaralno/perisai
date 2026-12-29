import type { ReactNode } from "react";

type FaqItemProps = {
  question: string;
  children: ReactNode;
};

export function FaqItem({ question, children }: FaqItemProps) {
  return (
    <details className="rounded-2xl bg-white px-6 shadow-[0_8px_20px_rgba(20,40,80,0.06)]">
      <summary className="flex min-h-16 cursor-pointer items-center font-semibold">
        {question}
      </summary>
      <p className="pb-5 leading-[1.6] text-[#555]">{children}</p>
    </details>
  );
}
