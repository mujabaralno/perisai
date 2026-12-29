import { Card } from "./Card";

type MiniFeatureCardProps = {
  title: string;
  description: string;
};

export function MiniFeatureCard({ title, description }: MiniFeatureCardProps) {
  return (
    <Card padding="none" className="p-7">
      <h3 className="text-xl font-semibold">{title}</h3>
      <p className="mt-2 leading-[1.6] text-[#555]">{description}</p>
    </Card>
  );
}
