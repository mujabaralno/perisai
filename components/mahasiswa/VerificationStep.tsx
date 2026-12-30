type VerificationStepState = "done" | "current" | "locked";

const circleStyles: Record<VerificationStepState, string> = {
  done: "border-[#a8700d] bg-[#f2bd45] text-[#5a3b00]",
  current: "border-[#4a2aae] bg-[#6741ef] text-white",
  locked: "border-[#b9b7c6] bg-[#e4e3ea] text-[#6b6880]",
};

type VerificationStepProps = {
  state: VerificationStepState;
  marker: string;
  title: string;
  caption: string;
};

export function VerificationStep({ state, marker, title, caption }: VerificationStepProps) {
  return (
    <div className="flex flex-1 basis-[180px] flex-col items-center gap-2.5">
      <span
        aria-hidden="true"
        className={`flex h-16 w-16 items-center justify-center rounded-full border-[3px] border-b-[8px] text-2xl font-bold ${circleStyles[state]}`}
      >
        {marker}
      </span>
      <strong>{title}</strong>
      <span className="text-sm text-[#555]">{caption}</span>
    </div>
  );
}
