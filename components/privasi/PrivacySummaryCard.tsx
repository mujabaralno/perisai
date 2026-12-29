import type { ReactNode } from "react";
import { Card } from "@/components/shared/Card";

type PrivacySummaryCardProps = {
  title: string;
  children: ReactNode;
};

export function PrivacySummaryCard({ title, children }: PrivacySummaryCardProps) {
  return (
    <Card className="p-6">
      <h3 className="text-xl font-semibold text-[#4a2aae]">{title}</h3>
      <p className="mt-2 leading-[1.6] text-[#555]">{children}</p>
    </Card>
  );
}
