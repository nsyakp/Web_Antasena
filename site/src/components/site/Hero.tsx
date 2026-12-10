import { ChevronRight } from "lucide-react";
import Link from "next/link";
import { Img } from "@/components/Img";
import { Marquee } from "@/components/ui/marquee";

export function Hero({
  headline,
  bgImage,
  marquee,
}: {
  headline: string;
  bgImage: string;
  marquee: { id: string; text: string }[];
}) {
  const items = marquee.length ? marquee : [{ id: "x", text: "Thoughtful Planning" }];
  const ctaHeadline = headline === "Experience\nThe Industrial Way"
    ? "Experience\nThe Antasena Way"
    : headline;

  return (
    <section className="group relative flex min-h-screen flex-col justify-between overflow-x-hidden bg-ink">
      <Img src={bgImage} alt="" priority sizes="100vw" />
      <div className="absolute inset-0 bg-black/65" aria-hidden />
      {/* Vertical accent line */}
      <div className="absolute inset-y-0 left-0 w-[10px] bg-accent md:w-[14px]" aria-hidden />

      <div className="relative flex flex-1 items-center pt-24">
        <Marquee className="w-full [--duration:45s] [--gap:0rem] p-0" repeat={3}>
          {items.map((m) => (
            <span
              key={m.id}
              className="whitespace-nowrap pr-6 text-3xl font-light leading-none tracking-tight text-white/70 md:text-5xl lg:text-6xl"
            >
              {m.text} <span className="px-2 text-accent">&gt;</span>
            </span>
          ))}
        </Marquee>
      </div>

      <div className="relative px-10 pb-16 md:px-28 md:pb-24">
        <Link
          href="/about/overview"
          className="group inline-flex items-end gap-4 whitespace-pre-line text-4xl font-light leading-[1.15] text-white outline-none md:text-6xl lg:text-7xl"
          aria-label={ctaHeadline.replace(/\s+/g, " ").trim()}
        >
          <h1>{ctaHeadline}</h1>
          <ChevronRight
            className="mb-1 shrink-0 text-[#E87A1E] transition-transform duration-300 group-hover:translate-x-2 group-focus-visible:translate-x-2 md:mb-3"
            size={44}
            strokeWidth={1.25}
            aria-hidden
          />
        </Link>
      </div>
    </section>
  );
}
