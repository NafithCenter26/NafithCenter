import { cn } from "@/utils/cn";

type SectionWaveProps = {
  /** Background color of the section ABOVE the wave */
  from: string;
  /** Background color of the section BELOW the wave */
  to: string;
  /** Alternate curve silhouette so consecutive waves feel organic and varied */
  variant?: 1 | 2 | 3;
  /** Optional subtle crimson-tinted translucent back layer for extra depth */
  accentLayer?: boolean;
  className?: string;
};

/**
 * Reusable layered organic SVG wave divider connecting two adjacent sections.
 * Uses negative vertical margins (-my-px) to prevent 1px subpixel gaps on Retina/DPI displays.
 */
export function SectionWave({
  from,
  to,
  variant = 1,
  accentLayer = true,
  className,
}: SectionWaveProps) {
  const paths =
    variant === 1
      ? {
          back: "M0,26 C260,64 560,2 880,38 C1160,68 1320,16 1440,34 L1440,72 L0,72 Z",
          front:
            "M0,44 C300,12 620,68 940,32 C1180,8 1340,52 1440,38 L1440,72 L0,72 Z",
        }
      : variant === 2
      ? {
          back: "M0,38 C220,6 520,62 840,28 C1120,0 1300,56 1440,24 L1440,72 L0,72 Z",
          front:
            "M0,30 C280,68 600,10 920,46 C1160,70 1340,22 1440,42 L1440,72 L0,72 Z",
        }
      : {
          back: "M0,20 C340,66 680,4 1020,44 C1220,66 1350,26 1440,36 L1440,72 L0,72 Z",
          front:
            "M0,46 C260,14 580,66 900,34 C1160,10 1320,54 1440,30 L1440,72 L0,72 Z",
        };

  return (
    <div
      aria-hidden="true"
      style={{ backgroundColor: from }}
      className={cn(
        "pointer-events-none relative -my-px w-full select-none overflow-hidden leading-none",
        className
      )}
    >
      <svg
        viewBox="0 0 1440 72"
        fill="none"
        preserveAspectRatio="none"
        className="block h-8 w-full sm:h-11 lg:h-14"
      >
        {accentLayer && (
          <path d={paths.back} fill="rgba(196, 30, 40, 0.055)" />
        )}
        <path d={paths.front} fill={to} />
      </svg>
    </div>
  );
}
