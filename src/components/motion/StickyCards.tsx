"use client";

import { motion, useReducedMotion } from "motion/react";
import { useRef } from "react";
import { useDesktop } from "@/lib/useDesktop";

export type StickyCard = {
  tag: string;
  title: string;
  sub: string;
  href: string;
  bg: string;
  fg: string;
  tagColor: string;
  subColor: string;
};

// Sticky deck come nel mockup: ogni card è sticky con offset crescente
// (40/68/96px) e entra con translateY(90px) scale(.93) → none
export function StickyCards({ cards, className }: { cards: StickyCard[]; className?: string }) {
  const reduced = useReducedMotion();
  const desktop = useDesktop();
  const ref = useRef<HTMLDivElement>(null);

  return (
    <div ref={ref} className={className}>
      {cards.map((c, i) => (
        <motion.a
          key={c.title}
          href={c.href}
          initial={reduced || !desktop ? false : { y: 90, scale: 0.93 }}
          whileInView={desktop ? { y: 0, scale: 1 } : undefined}
          viewport={{ amount: 0.3 }}
          transition={{ duration: 0.7, ease: [0.25, 1, 0.5, 1] }}
          className="mb-8 flex min-h-[340px] flex-col justify-between rounded-[28px] p-7 md:sticky md:mb-20 md:h-[540px] md:p-13"
          style={{
            top: desktop ? 40 + i * 28 : undefined,
            backgroundColor: c.bg,
            color: c.fg,
          }}
        >
          <span className="text-[17px] md:text-[19px]" style={{ color: c.tagColor }}>
            {c.tag}
          </span>
          <div>
            <h3 className="dp text-[clamp(34px,10vw,170px)] md:text-[clamp(70px,12vw,170px)]">{c.title}</h3>
            <p className="mt-5 text-base md:mt-6 md:text-lg" style={{ color: c.subColor }}>
              {c.sub}
            </p>
          </div>
        </motion.a>
      ))}
    </div>
  );
}
