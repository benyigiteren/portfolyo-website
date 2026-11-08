"use client";

import { motion, useReducedMotion } from "motion/react";
import { cn } from "@/lib/utils";
import { config } from "@/lib/config";
import { TechIconInline } from "@/components/TechIcon";

type MarqueeProps = {
  className?: string;
};

/**
 * Tech logo marquee — real brand SVGs drifting horizontally.
 * Duplicated list for seamless -50% loop. GPU transform only.
 */
export function TechMarquee({ className }: MarqueeProps) {
  const reduce = useReducedMotion();
  const items = [...config.about.languages, ...config.about.tools];
  const list = [...items, ...items];

  return (
    <div
      className={cn(
        "group relative flex w-full overflow-hidden py-3",
        className,
      )}
      aria-hidden
    >
      <div
        className={cn(
          "marquee-track flex shrink-0 items-center gap-3.5 whitespace-nowrap pr-3.5 group-hover:[animation-play-state:paused]",
          reduce && "[animation-play-state:paused]",
        )}
      >
        {list.map((item, i) => (
          <div
            key={i}
            className="flex items-center gap-2.5 rounded-full border border-white/8 bg-white/[0.028] px-3.5 py-1.5 backdrop-blur-md transition-all duration-300 hover:border-accent/40 hover:bg-white/[0.07] hover:scale-[1.03]"
          >
            <TechIconInline item={item} size={20} />
            <span className="text-xs font-medium tracking-tight text-ink/80">
              {item.name}
            </span>
          </div>
        ))}
      </div>
      <div className="pointer-events-none absolute inset-y-0 left-0 w-28 bg-gradient-to-r from-void via-void/80 to-transparent" />
      <div className="pointer-events-none absolute inset-y-0 right-0 w-28 bg-gradient-to-l from-void via-void/80 to-transparent" />
    </div>
  );
}
