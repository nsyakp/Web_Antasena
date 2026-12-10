"use client";

import Link from "next/link";
import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronRight } from "lucide-react";
import { Img } from "@/components/Img";
import { cn } from "@/lib/utils";

type Project = { id: string; title: string; slug: string; categoryLabel: string; summary: string };
type Dir = "top" | "right" | "bottom" | "left";

const offset = (d: Dir) =>
  d === "top" ? { y: "-100%", x: 0 } : d === "bottom" ? { y: "100%", x: 0 } : d === "left" ? { x: "-100%", y: 0 } : { x: "100%", y: 0 };

/** Arah masuk/keluar pointer relatif terhadap kartu (pola Direction-Aware Hover ala Aceternity). */
function getDirection(e: React.PointerEvent<HTMLElement>): Dir {
  const r = e.currentTarget.getBoundingClientRect();
  const x = e.clientX - r.left - r.width / 2;
  const y = e.clientY - r.top - r.height / 2;
  if (Math.abs(x) * r.height > Math.abs(y) * r.width) return x > 0 ? "right" : "left";
  return y > 0 ? "bottom" : "top";
}

export function FeaturedProjects({
  projects,
  bgImage,
  title = "Featured Projects",
  layout = "featured",
}: {
  projects: Project[];
  bgImage: string;
  title?: string;
  layout?: "featured" | "service";
}) {
  const [active, setActive] = useState<string | null>(null);
  const [dir, setDir] = useState<Dir>("left");
  const isHomepageLayout = layout === "featured";

  return (
    <section className="relative overflow-x-hidden bg-ink py-20 md:py-28">
      <Img src={bgImage} alt="" sizes="100vw" className="opacity-40" />
      <div className="absolute inset-0 bg-black/60" aria-hidden />
      <div className="relative mx-auto max-w-[1200px] px-6 md:px-12">
        <h2 className="mb-12 text-center text-3xl font-light text-white md:mb-16 md:text-5xl">{title}</h2>

        <div className={cn(
          "grid grid-cols-1",
          layout === "service"
            ? "gap-6 md:grid-cols-2 lg:grid-cols-4"
            : "border border-black/10 bg-paper md:grid-cols-2 lg:grid-cols-4",
        )}>
          {projects.map((p) => {
            const on = active === p.id;
            return (
              <article
                key={p.id}
                onPointerEnter={(e) => {
                  if (e.pointerType !== "mouse") return;
                  setDir(getDirection(e));
                  setActive(p.id);
                }}
                onPointerLeave={(e) => {
                  if (e.pointerType !== "mouse") return;
                  setDir(getDirection(e));
                  if (e.currentTarget.contains(document.activeElement)) return;
                  setActive((a) => (a === p.id ? null : a));
                }}
                onClick={(e) => {
                  // Tap-to-reveal untuk layar sentuh (mouse sudah ditangani hover)
                  if ((e.nativeEvent as PointerEvent).pointerType === "mouse") return;
                  setDir("top");
                  setActive((a) => (a === p.id ? null : p.id));
                }}
                onFocusCapture={() => {
                  setDir("top");
                  setActive(p.id);
                }}
                onBlurCapture={(e) => {
                  const nextTarget = e.relatedTarget;
                  if (nextTarget instanceof Node && e.currentTarget.contains(nextTarget)) return;
                  if (e.currentTarget.matches(":hover")) return;
                  setActive((current) => (current === p.id ? null : current));
                }}
                className={cn(
                  "relative flex min-h-[300px] flex-col overflow-hidden md:min-h-[460px]",
                  layout === "service"
                    ? "bg-paper"
                    : "cursor-pointer border-b border-black/10 md:border-b-0 md:border-r md:last:border-r-0",
                )}
              >
                <AnimatePresence custom={dir}>
                  {on && (
                    <motion.div
                      key="fill"
                      custom={dir}
                      variants={{
                        initial: (d: Dir) => offset(d),
                        animate: { x: 0, y: 0 },
                        exit: (d: Dir) => offset(d),
                      }}
                      initial="initial"
                      animate="animate"
                      exit="exit"
                      transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                      className={cn(
                        "absolute inset-0",
                        isHomepageLayout ? "bg-accent" : "bg-[#E87A1E]",
                      )}
                      aria-hidden
                    />
                  )}
                </AnimatePresence>

                <span className="absolute left-3 top-4 z-10 text-[10px] uppercase tracking-[0.2em] [writing-mode:vertical-rl]">
                  <span
                    className={cn(
                      "transition-colors duration-300",
                      isHomepageLayout ? (on ? "text-white" : "text-muted") : "text-ink",
                    )}
                  >
                    {p.categoryLabel}
                  </span>
                </span>

                <div className="relative z-10 flex flex-1 flex-col justify-between px-8 pb-8 pt-10 pl-10 md:pl-8">
                  {isHomepageLayout ? (
                    <div className="flex flex-1 items-center justify-center">
                      <AnimatePresence mode="wait" initial={false}>
                        {on ? (
                          <motion.p
                            key="summary"
                            initial={{ opacity: 0, y: 8 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -8 }}
                            transition={{ duration: 0.25, delay: 0.05 }}
                            className="w-full text-center text-sm leading-relaxed text-white md:text-base"
                          >
                            {p.summary}
                          </motion.p>
                        ) : (
                          <motion.h3
                            key="title"
                            initial={{ opacity: 0, y: 8 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -8 }}
                            transition={{ duration: 0.2 }}
                            className="w-full text-center text-xl font-light leading-snug text-ink md:text-2xl"
                          >
                            {p.title}
                          </motion.h3>
                        )}
                      </AnimatePresence>
                    </div>
                  ) : (
                    <div>
                      <h3 className="text-xl font-light leading-snug text-ink md:text-2xl">{p.title}</h3>
                      <AnimatePresence>
                        {on && (
                          <motion.p
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: "auto" }}
                            exit={{ opacity: 0, height: 0 }}
                            transition={{ duration: 0.3, delay: 0.1 }}
                            className="mt-5 overflow-hidden text-sm leading-relaxed text-ink"
                          >
                            {p.summary}
                          </motion.p>
                        )}
                      </AnimatePresence>
                    </div>
                  )}
                  <Link
                    href={`/projects/${p.slug}`}
                    onClick={(e) => e.stopPropagation()}
                    className={cn(
                      "mt-8 inline-flex items-center gap-1 text-sm transition-colors duration-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4",
                      isHomepageLayout
                        ? on
                          ? "text-white focus-visible:outline-white"
                          : "text-ink focus-visible:outline-accent"
                        : "text-[#0F2C59] focus-visible:outline-accent",
                    )}
                  >
                    Learn more{" "}
                    <ChevronRight
                      className={cn(
                        isHomepageLayout ? (on ? "text-white" : "text-accent") : "text-[#E87A1E]",
                      )}
                      size={20}
                      strokeWidth={1.5}
                    />
                  </Link>
                </div>
              </article>
            );
          })}
        </div>

        <div className="mt-12 text-center">
          <Link
            href="/projects"
            className="inline-block border border-white/80 px-8 py-3 text-xs uppercase tracking-[0.2em] text-white transition-colors hover:bg-white hover:text-ink"
          >
            View all projects
          </Link>
        </div>
      </div>
    </section>
  );
}
