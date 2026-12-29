import { Button } from "@/components/shared/Button";
import { CheckItem } from "@/components/shared/CheckItem";

type ServicePlanTone = "light" | "blue";

type ServicePlanCardProps = {
  title: string;
  description: string;
  ctaLabel: string;
  ctaHref: string;
  features: string[];
  tone?: ServicePlanTone;
};

export function ServicePlanCard({
  title,
  description,
  ctaLabel,
  ctaHref,
  features,
  tone = "light",
}: ServicePlanCardProps) {
  const isBlue = tone === "blue";

  return (
    <div
      className={`my-6 flex flex-col gap-5 rounded-[18px] ${
        isBlue
          ? "bg-[#1565e8] px-8 py-12 text-white"
          : "border border-[#e8e8ec] bg-[#f5f6f8] p-8"
      }`}
    >
      <div>
        <h3 className="text-xl font-semibold">{title}</h3>
        <p className={`text-sm leading-[1.6] ${isBlue ? "text-white" : "text-[#555]"}`}>
          {description}
        </p>
      </div>

      <Button href={ctaHref} variant={isBlue ? "secondary" : "primary"}>
        {ctaLabel}
      </Button>

      <div className="flex flex-col gap-3 text-[15px]">
        {features.map((feature) => (
          <CheckItem key={feature}>{feature}</CheckItem>
        ))}
      </div>
    </div>
  );
}
