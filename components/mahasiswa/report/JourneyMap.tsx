import type { CSSProperties } from "react";
import { Logo } from "@/components/shared/Logo";

export type JourneyStep = {
  label: string;
  caption?: string;
  icon?: "flag" | "lock";
};

type JourneyMapProps = {
  steps: JourneyStep[];
  /** Nomor checkpoint aktif, mulai dari 1 */
  current: number;
};

// x dalam persen, y dalam px (tinggi peta 250px)
const positions = [
  { x: 12.5, y: 150 },
  { x: 37.5, y: 100 },
  { x: 62.5, y: 150 },
  { x: 87.5, y: 100 },
];

// Koordinat path memakai viewBox 1000 x 250, sejajar dengan positions
const pathD =
  "M125 150C250 150 250 100 375 100S500 150 625 150S750 100 875 100";

const icons = {
  flag: "M6 21V4h12l-3 4 3 4H6",
  lock: "M6 11h12v9H6zM9 11V8a3 3 0 016 0v3",
  check: "M5 12l5 5 9-10",
};

// Teks khusus pembaca layar
const srOnly: CSSProperties = {
  position: "absolute",
  width: 1,
  height: 1,
  overflow: "hidden",
  clipPath: "inset(50%)",
  whiteSpace: "nowrap",
};

const nodeStyles = {
  done: {
    circle:
      "border-[#a8700d] shadow-[0_10px_18px_rgba(20,40,80,0.12)]",
    icon: "#5a3b00",
    background: "linear-gradient(#ffd76a, #e8ab2c)",
    status: "Sudah dilewati",
  },
  current: {
    circle:
      "border-[#4a2aae] shadow-[0_0_0_10px_rgba(103,65,239,0.2)]",
    icon: "#ffffff",
    background: "linear-gradient(#7b59f1, #6741ef)",
    status: "Checkpoint saat ini",
  },
  locked: {
    circle:
      "border-[#b9b7c6] shadow-[0_10px_18px_rgba(20,40,80,0.12)]",
    icon: "#6b6880",
    background: "#e4e3ea",
    status: "Belum terbuka",
  },
};

export function JourneyMap({ steps, current }: JourneyMapProps) {
  const visible = steps.slice(0, positions.length);
  if (visible.length === 0) return null;

  const active = Math.min(Math.max(current, 1), visible.length);
  const activePos = positions[active - 1];

  return (
    <div className="flex flex-col gap-4">

      <div className="overflow-x-auto py-12 rounded-[18px] border border-[#e8e8ec] bg-[#fbfbfc] bg-[radial-gradient(#dcdde2_1px,transparent_1.5px)] bg-size-[10px_10px]" style={{ overflowY: "hidden" }}>
        <div className="relative h-[250px] min-w-[560px]">
          <svg
            viewBox="0 0 1000 250"
            preserveAspectRatio="none"
            fill="none"
            aria-hidden="true"
            className="absolute inset-0 h-full w-full"
          >
            <path
              d={pathD}
              stroke="#d9d6ea"
              strokeWidth="22"
              strokeLinecap="round"
              vectorEffect="non-scaling-stroke"
            />
            <path
              d={pathD}
              stroke="#ffffff"
              strokeWidth="3"
              strokeDasharray="10 12"
              vectorEffect="non-scaling-stroke"
            />
          </svg>

          <ol aria-label="Perjalanan laporan">
            {visible.map((step, index) => {
              const pos = positions[index];
              const number = index + 1;
              const state =
                number < active ? "done" : number === active ? "current" : "locked";
              const style = nodeStyles[state];
              const isLast = index === visible.length - 1;

              const iconName =
                state === "done"
                  ? "check"
                  : state === "current"
                    ? "flag"
                    : (step.icon ?? (isLast ? "flag" : "lock"));

              return (
                <li
                  key={step.label}
                  aria-current={state === "current" ? "step" : undefined}
                  className="absolute"
                  style={{ left: `${pos.x}%`, top: pos.y }}
                >
                  <span
                    className={`absolute flex h-[72px] w-[72px] items-center justify-center rounded-full border-x-[3px] border-b-[8px] border-t-[3px] border-solid ${style.circle}`}
                    style={{
                      transform: "translate(-50%, -50%)",
                      background: style.background,
                    }}
                  >
                    <svg
                      width="30"
                      height="30"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke={style.icon}
                      strokeWidth="2.6"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      <path d={icons[iconName]} />
                    </svg>
                  </span>

                  <div
                    className="absolute text-center"
                    style={{ top: 48, width: 130, transform: "translateX(-50%)" }}
                  >
                    <strong className="text-[#0d0f14]">{step.label}</strong>
                    {step.caption ? (
                      <p className="text-[13px] text-[#555]">{step.caption}</p>
                    ) : null}
                    <span style={srOnly}>{style.status}</span>
                  </div>
                </li>
              );
            })}
          </ol>

          {/* Domi berdiri di atas checkpoint aktif */}
          <div
            aria-hidden="true"
            className="absolute"
            style={{
              left: `${activePos.x}%`,
              top: activePos.y - 82,
              transform: "translate(-50%, -50%)",
            }}
          >
            <Logo size={84} />
          </div>
        </div>
      </div>
    </div>
  );
}