"use client";

import { motion, useInView, useReducedMotion } from "framer-motion";
import { useRef } from "react";

export type ServiceMetric = { id: string; value: number; label: string };

export function ServiceMetrics({ metrics }: { metrics: ServiceMetric[] }) {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: false, amount: 0.25 });
  const reduceMotion = useReducedMotion();

  if (!metrics.length) return null;

  return (
    <section ref={ref} className="bg-[#0F2C59] py-12 text-white md:py-16">
      <div className="mx-auto grid max-w-[1200px] grid-cols-1 gap-8 px-6 sm:grid-cols-3 md:px-12">
        {metrics.map((metric, index) => (
          <motion.div
            key={metric.id}
            className="text-center"
            initial={reduceMotion ? false : { opacity: 0, y: 18 }}
            animate={reduceMotion ? { opacity: 1, y: 0 } : inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 18 }}
            transition={{
              duration: reduceMotion ? 0 : 0.55,
              delay: reduceMotion ? 0 : inView ? index * 0.13 : 0,
              ease: "easeOut",
            }}
          >
            <p className="text-5xl font-light leading-none text-white md:text-6xl">{metric.value}</p>
            <p className="mt-3 text-[11px] uppercase tracking-[0.18em] text-white/75 md:text-xs">{metric.label}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
