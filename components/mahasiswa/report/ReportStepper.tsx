const steps = [
  "Jenis kejadian",
  "Kejadian",
  "Cerita",
  "Bukti",
  "Tinjau & kirim",
];

type ReportStepperProps = {
  currentStep: number;
};

export function ReportStepper({ currentStep }: ReportStepperProps) {
  return (
    <ol aria-label="Langkah" className="m-0 grid list-none grid-cols-5 gap-2 p-0">
      {steps.map((label, index) => {
        const stepNumber = index + 1;
        const isCurrent = stepNumber === currentStep;
        const isDone = stepNumber < currentStep;

        return (
          <li
            key={label}
            aria-current={isCurrent ? "step" : undefined}
            className={`rounded-[4px] border-t-[8px] pt-2 text-[13px] ${
              isCurrent
                ? "border-[#6741ef] font-semibold text-[#6741ef]"
                : isDone
                  ? "border-[#6741ef] font-normal text-[#666]"
                  : "border-[#e4e3ea] font-normal text-[#666]"
            }`}
          >
            {stepNumber}
            <span className={`${isCurrent ? "block" : "hidden min-[1000px]:block"}`}>
              {label}
            </span>
          </li>
        );
      })}
    </ol>
  );
}
