"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Img } from "@/components/Img";
import { resolveIcon } from "@/lib/icons";
import { cn } from "@/lib/utils";

type Service = { id: string; title: string; slug: string; shortDescription: string; iconName: string; heroImageUrl: string };

export function ServiceCards({ services, heading }: { services: Service[]; heading: string }) {
  return (
    <section id="services" className="overflow-x-hidden bg-paper py-20 md:py-28">
      <div className="mx-auto max-w-[1400px] px-6 md:px-12">
        <h2 className="section-title mb-12 md:mb-20">{heading}</h2>

        <div className="flex flex-col gap-12 md:gap-24">
          {services.map((s, i) => {
            const Icon = resolveIcon(s.iconName);
            const imgRight = i % 2 === 1;
            return (
              <motion.article
                key={s.id}
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: 0.6, ease: "easeOut" }}
                className="group relative md:min-h-[420px]"
              >
                {/* Image: 70% wide, alternates side */}
                <div
                  className={cn(
                    "relative aspect-[16/9] w-full md:aspect-auto md:h-[420px] md:w-[72%]",
                    "overflow-hidden",
                    imgRight && "md:ml-auto",
                  )}
                >
                  <Img src={s.heroImageUrl} alt={s.title} sizes="(min-width:768px) 70vw, 100vw" />
                </div>

                {/* Frosted card: stacked on mobile, overlapping on md+ */}
                <div
                  className={cn(
                    "relative bg-white p-6 md:absolute md:top-1/2 md:w-[44%] md:-translate-y-1/2 md:bg-white/90 md:p-10 md:backdrop-blur-sm",
                    imgRight ? "md:left-0" : "md:right-0",
                  )}
                >
                  <Icon className="mb-5 text-accent" size={34} strokeWidth={1.25} aria-hidden />
                  <h3 className="mb-3 text-2xl font-light text-ink md:text-3xl">{s.title}</h3>
                  <p className="mb-6 line-clamp-2 text-sm leading-relaxed text-muted">{s.shortDescription}</p>
                  <Link
                    href={`/services/${s.slug}`}
                    className="group inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-ink hover:text-accent"
                  >
                    Learn more <span className="text-accent transition-transform group-hover:translate-x-1">&gt;</span>
                  </Link>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
