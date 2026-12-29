import { Button } from "@/components/shared/Button";
import { Card } from "@/components/shared/Card";
import { Tag } from "@/components/shared/Tag";

type ComplaintTypeCardProps = {
  title: string;
  description: string;
  tags: string[];
  reportHref?: string;
};

export function ComplaintTypeCard({
  title,
  description,
  tags,
  reportHref = "#",
}: ComplaintTypeCardProps) {
  return (
    <Card padding="none" className="flex flex-col gap-4 p-7">
      <h3 className="text-xl font-semibold">{title}</h3>
      <p className="flex-1 leading-[1.6] text-[#555]">{description}</p>
      <div className="flex flex-wrap gap-2">
        {tags.map((tag) => (
          <Tag key={tag}>{tag}</Tag>
        ))}
      </div>
      <Button href={reportHref} variant="secondary">
        Laporkan
      </Button>
    </Card>
  );
}
