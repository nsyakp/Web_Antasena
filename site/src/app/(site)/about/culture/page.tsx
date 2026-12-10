import type { Metadata } from "next";
import { Img } from "@/components/Img";
import { PageHeader } from "@/components/site/PageHeader";
import { getSections } from "@/lib/queries";
import { paragraphs } from "@/lib/utils";

export const metadata: Metadata = { title: "Culture", description: "Safety initiatives and the people behind our work." };

export default async function CulturePage() {
  const s = await getSections(["culture-safety", "culture-quote"]);
  const safety = s["culture-safety"];
  const quote = s["culture-quote"];
  return (
    <>
      <PageHeader eyebrow="About" title="Culture" />
      {safety && (
        <section className="mx-auto grid max-w-[1200px] items-center gap-10 px-6 py-16 md:grid-cols-2 md:gap-16 md:px-12 md:py-24">
          <div>
            <h2 className="section-title mb-6">{safety.title}</h2>
            <div className="prose-plain">{paragraphs(safety.body).map((p, i) => <p key={i}>{p}</p>)}</div>
          </div>
          {safety.imageUrl && (
            <div className="relative aspect-[4/3] overflow-hidden">
              <Img src={safety.imageUrl} alt={safety.title} sizes="(min-width:768px) 50vw, 100vw" />
            </div>
          )}
        </section>
      )}
      {quote && (
        <section className="bg-accent py-20 md:py-28">
          <figure className="mx-auto max-w-[900px] px-6 text-center md:px-12">
            <blockquote className="text-2xl font-light leading-snug text-ink md:text-4xl">“{quote.body}”</blockquote>
            <figcaption className="eyebrow mt-8 text-ink/80">{quote.title}</figcaption>
          </figure>
        </section>
      )}
    </>
  );
}
