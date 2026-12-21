import type { CSSProperties } from "react";
import type { StarPattern } from "@/lib/star-pattern";

type Props = {
  pattern: StarPattern;
  active: boolean;
};

export function StylizedStarPattern({ pattern, active }: Props) {
  return (
    <svg
      viewBox="0 0 100 100"
      className="h-full w-full text-[#E8C99A]"
      aria-hidden
    >
      {pattern.edges.map(([a, b], i) => {
        const s0 = pattern.stars[a];
        const s1 = pattern.stars[b];
        if (!s0 || !s1) return null;
        return (
          <line
            key={`${a}-${b}`}
            x1={s0.x}
            y1={s0.y}
            x2={s1.x}
            y2={s1.y}
            stroke="currentColor"
            strokeWidth={0.6}
            strokeLinecap="round"
            pathLength={100}
            strokeDasharray={active ? 100 : undefined}
            className={
              active
                ? "motion-safe:animate-constellation-line opacity-0"
                : "opacity-25 motion-reduce:opacity-50"
            }
            style={
              active
                ? {
                    animationDelay: `${320 + i * 70}ms`,
                    animationFillMode: "forwards",
                  }
                : undefined
            }
          />
        );
      })}
      {pattern.stars.map((star, i) => (
        <circle
          key={i}
          cx={star.x}
          cy={star.y}
          r={2.2}
          fill="currentColor"
          className={
            active
              ? "motion-safe:animate-constellation-fold opacity-0 motion-reduce:animate-none motion-reduce:opacity-100"
              : "opacity-80"
          }
          style={
            active
              ? ({
                  "--fold-x": `${(50 - star.x) * 0.22}px`,
                  "--fold-y": `${(50 - star.y) * 0.22}px`,
                  animationDelay: `${200 + i * 85}ms`,
                  animationFillMode: "forwards",
                } as CSSProperties)
              : undefined
          }
        />
      ))}
    </svg>
  );
}