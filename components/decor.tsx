import type { SVGProps } from "react";

/**
 * The roofline from the KM Developers logo: chimney, gable and the long eave
 * that runs out to the right. Used as the site's recurring motif.
 */
export function Roofline({ draw = false, className, ...props }: SVGProps<SVGSVGElement> & { draw?: boolean }) {
  return (
    <svg
      viewBox="0 0 420 96"
      fill="none"
      aria-hidden="true"
      className={`${draw ? "roof-draw " : ""}${className ?? ""}`}
      {...props}
    >
      <path
        d="M6 86 L158 10 L252 58 H414"
        pathLength={1}
        stroke="currentColor"
        strokeWidth={7}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M150 26 L232 68"
        pathLength={1}
        stroke="currentColor"
        strokeWidth={5}
        strokeLinecap="round"
      />
      <path
        d="M58 60 V20 H82 V48"
        pathLength={1}
        stroke="currentColor"
        strokeWidth={6}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

const leaf = "M0 0 C9 -9 28 -11 40 0 C28 11 9 9 0 0 Z";

/** A botanical sprig in the spirit of the reference's hand-drawn foliage. */
export function Sprig({ className, flip = false }: { className?: string; flip?: boolean }) {
  const leaves = [
    { x: 60, y: 210, r: -38, s: 1.05, o: 0.9 },
    { x: 61, y: 196, r: 212, s: 0.95, o: 0.75 },
    { x: 59, y: 160, r: -44, s: 0.95, o: 0.85 },
    { x: 60, y: 146, r: 220, s: 0.9, o: 0.7 },
    { x: 61, y: 110, r: -50, s: 0.85, o: 0.9 },
    { x: 61, y: 96, r: 226, s: 0.8, o: 0.75 },
    { x: 62, y: 64, r: -58, s: 0.7, o: 0.85 },
    { x: 62, y: 54, r: 236, s: 0.65, o: 0.7 },
    { x: 63, y: 24, r: -86, s: 0.55, o: 0.9 },
  ];
  return (
    <svg
      viewBox="0 0 120 260"
      aria-hidden="true"
      className={className}
      style={flip ? { transform: "scaleX(-1)" } : undefined}
    >
      <path
        d="M58 258 C55 210 64 150 60 96 C58 66 62 40 63 22"
        fill="none"
        stroke="currentColor"
        strokeWidth={2.2}
        strokeLinecap="round"
      />
      {leaves.map((l, i) => (
        <g key={i} transform={`translate(${l.x} ${l.y}) rotate(${l.r}) scale(${l.s})`}>
          <path d={leaf} fill="currentColor" fillOpacity={l.o} />
          <path d="M2 0 H34" stroke="var(--color-cream)" strokeOpacity={0.55} strokeWidth={1.2} />
        </g>
      ))}
    </svg>
  );
}

/** Soft organic wash used behind photos and as section corners. */
export function Wash({ className, variant = 1 }: { className?: string; variant?: 1 | 2 | 3 }) {
  const d = {
    1: "M112 8C160 -4 214 18 236 62C260 108 246 170 204 204C162 238 96 246 52 214C8 182 -8 120 10 76C26 36 66 20 112 8Z",
    2: "M70 18C116 -6 190 4 226 46C262 88 252 152 214 196C176 240 108 250 62 222C16 194 -4 140 6 96C14 58 36 36 70 18Z",
    3: "M130 14C178 20 228 52 238 104C248 156 214 212 160 234C106 256 42 236 16 190C-10 144 4 82 40 48C68 22 96 10 130 14Z",
  }[variant];
  return (
    <svg viewBox="0 0 250 250" aria-hidden="true" className={className} preserveAspectRatio="none">
      <path d={d} fill="currentColor" />
    </svg>
  );
}

/** Wavy section edge, as in the reference's hero. */
export function WaveEdge({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 1440 90" preserveAspectRatio="none" aria-hidden="true" className={className}>
      <path
        d="M0 46C160 82 330 92 520 64C710 36 860 4 1060 18C1210 28 1330 58 1440 50V90H0Z"
        fill="currentColor"
      />
    </svg>
  );
}
