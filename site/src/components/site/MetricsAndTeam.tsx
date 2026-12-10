"use client";

import { motion, useInView, useReducedMotion } from "framer-motion";
import { useRef } from "react";

export function MetricsBar({
  metrics,
}: {
  metrics: { id: string; label: string; valueNumber: number; suffix: string }[];
}) {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: false, amount: 0.25 });
  const reduceMotion = useReducedMotion();

  if (!metrics.length) return null;

  return (
    <section ref={ref} className="bg-accent py-14 md:py-20">
      <div className="mx-auto grid max-w-[1200px] grid-cols-2 gap-x-6 gap-y-10 px-6 md:grid-cols-4 md:px-12">
        {metrics.map((m, index) => (
          <motion.div
            key={m.id}
            className="text-center"
            initial={reduceMotion ? false : { opacity: 0, y: 18 }}
            animate={
              reduceMotion
                ? { opacity: 1, y: 0 }
                : inView
                  ? { opacity: 1, y: 0 }
                  : { opacity: 0, y: 18 }
            }
            transition={{
              duration: reduceMotion ? 0 : 0.55,
              delay: reduceMotion ? 0 : inView ? index * 0.13 : 0,
              ease: "easeOut",
            }}
          >
            <div className="text-5xl font-light leading-none text-ink md:text-7xl">
              {m.valueNumber}
              {m.suffix}
            </div>
            <div className="mt-3 text-[11px] uppercase tracking-[0.2em] text-ink/90 md:text-xs">{m.label}</div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

export function TeamIntro({ heading, body }: { heading: string; body: string }) {
  return (
    <section className="bg-paper py-16 md:py-24">
      <div className="mx-auto grid max-w-[1200px] gap-8 px-6 md:grid-cols-2 md:gap-20 md:px-12">
        <h2 className="section-title">{heading}</h2>
        <p className="whitespace-pre-line text-base leading-relaxed text-muted md:text-lg">{body}</p>
      </div>
    </section>
  );
}
