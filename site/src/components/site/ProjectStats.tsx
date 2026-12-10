"use client";

import { motion, useInView, useReducedMotion } from "framer-motion";
import { useRef } from "react";

export function ProjectStats({
  stats,
}: {
  stats: { id: string; value: number; label: string }[];
}) {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: false, amount: 0.25 });
  const reduceMotion = useReducedMotion();

  return (
    <section ref={ref} className="overflow-hidden bg-[#0F2C59] py-14 md:py-20">
      <div className="mx-auto grid max-w-[1200px] grid-cols-1 gap-10 px-6 sm:grid-cols-3 md:px-12">
        {stats.map((stat, index) => (
          <motion.div
            key={stat.id}
            className="text-center text-white"
            initial={reduceMotion ? false : { opacity: 0, y: 18 }}
            animate={reduceMotion ? { opacity: 1, y: 0 } : inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 18 }}
            transition={{
              duration: reduceMotion ? 0 : 0.55,
              delay: reduceMotion ? 0 : inView ? index * 0.13 : 0,
              ease: "easeOut",
            }}
          >
            <p className="text-5xl font-light leading-none md:text-6xl">{stat.value}</p>
            <p className="mt-3 text-[11px] uppercase tracking-[0.18em] text-[#E87A1E] md:text-xs">{stat.label}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
