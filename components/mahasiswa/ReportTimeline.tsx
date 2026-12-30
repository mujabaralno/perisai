type ReportTimelineStep = {
  label: string;
  caption: string;
  active: boolean;
};

type ReportTimelineProps = {
  steps: ReportTimelineStep[];
};

export function ReportTimeline({ steps }: ReportTimelineProps) {
  return (
    <div className="flex flex-wrap gap-2.5">
      {steps.map((step) => (
        <div
          key={step.label}
          className={`flex-1 basis-[150px] rounded-[4px] border-t-[8px] pt-3 ${
            step.active ? "border-[#6741ef]" : "border-[#e4e3ea]"
          }`}
        >
          <strong>{step.label}</strong>
          <p className="text-sm leading-[1.6] text-[#555]">{step.caption}</p>
        </div>
      ))}
    </div>
  );
}
