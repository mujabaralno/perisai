import type { ReactNode } from "react";
import { Card } from "@/components/shared/Card";

type PrivacySectionCardProps = {
  id: string;
  title: string;
  children: ReactNode;
};

export function PrivacySectionCard({ id, title, children }: PrivacySectionCardProps) {
  return (
    <Card id={id} padding="none" className="flex scroll-mt-28 flex-col gap-3.5 p-8">
      <h3 className="text-2xl font-semibold">{title}</h3>
      {children}
    </Card>
  );
}
