import type { Metadata } from "next";
import Link from "next/link";
import { Img } from "@/components/Img";
import { PageHeader } from "@/components/site/PageHeader";
import { getSections, getSettings } from "@/lib/queries";
import { DEFAULT_SECTIONS, SECTION_DEFS } from "@/lib/about";
import { paragraphs } from "@/lib/utils";

export const metadata: Metadata = { title: "About", description: "Our vision, mission, core values and commitment." };

export default async function OverviewPage() {
  const [s, settings] = await Promise.all([
    getSections(SECTION_DEFS.filter((section) => section.group !== "culture").map((section) => section.key)),
    getSettings(),
  ]);
  const section = (key: string) => ({
    ...(s[key] ?? DEFAULT_SECTIONS[key]),
    key,
  });
  const intro = section("about-intro");
  const vision = section("about-vision");
  const missionItems = SECTION_DEFS.filter((item) => item.group === "mission").map((item) => section(item.key));
  const history = section("about-history");
  const coreValuesIntro = section("about-core-values-intro");
  const coreValues = SECTION_DEFS.filter((item) => item.group === "core-values" && item.key !== "about-core-values-intro").map((item) => section(item.key));
  const commitment = section("about-commitment");
  const [commitmentSubtitle, ...commitmentBody] = paragraphs(commitment.body);
  return (
    <>
      <PageHeader eyebrow="About" title="Overview" />
      <section className="mx-auto grid max-w-[1200px] gap-8 px-6 py-16 md:grid-cols-2 md:gap-20 md:px-12 md:py-24">
        <h2 className="section-title">{intro.title}</h2>
        <div className="prose-plain">{paragraphs(intro.body).map((p, i) => <p key={i}>{p}</p>)}</div>
      </section>
      <section className="border-y-[3px] border-[#E87A1E] bg-[#F4F4F4] px-6 py-16 md:px-12 md:py-24">
        <div className="mx-auto grid max-w-[1200px] gap-6 md:grid-cols-[1fr_2fr] md:gap-16">
          <h2 className="section-title">{vision.title}</h2>
          <div className="prose-plain">{paragraphs(vision.body).map((p, i) => <p key={i}>{p}</p>)}</div>
        </div>
      </section>
      <section className="bg-white px-6 py-16 md:px-12 md:py-24">
        <div className="mx-auto max-w-[1200px]">
          <h2 className="section-title mb-10 text-center md:mb-14">Our Mission</h2>
          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {missionItems.map((item) => (
              <article key={item.key} className="border-t-2 border-[#E87A1E] bg-[#F4F4F4] p-6 md:p-8">
                <h3 className="text-xl font-light text-[#0F2C59] md:text-2xl">{item.title}</h3>
                <p className="mt-4 text-sm leading-relaxed text-[#666666] md:text-base">{item.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
      <section className="mx-auto grid max-w-[1200px] items-center gap-10 px-6 py-16 md:grid-cols-2 md:gap-16 md:px-12 md:py-24">
        <div>
          <h2 className="section-title mb-6">{history.title}</h2>
          <div className="prose-plain">{paragraphs(history.body).map((p, i) => <p key={i}>{p}</p>)}</div>
        </div>
        {history.imageUrl && (
          <div className="relative aspect-[4/3] overflow-hidden">
            <Img src={history.imageUrl} alt={history.title} sizes="(min-width:768px) 50vw, 100vw" />
          </div>
        )}
      </section>
      <section className="bg-[#F4F4F4] px-6 py-16 md:px-12 md:py-24">
        <div className="mx-auto max-w-[1200px]">
          <div className="mb-10 flex flex-col gap-3 md:mb-14 md:flex-row md:items-end md:justify-between">
            <h2 className="section-title">{coreValuesIntro.title}</h2>
            <p className="text-sm uppercase tracking-[0.12em] text-[#E87A1E] md:text-base">{coreValuesIntro.body}</p>
          </div>
          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {coreValues.map((value) => (
              <article key={value.key} className="border-t-2 border-[#E87A1E] bg-white p-6 md:p-8">
                <h3 className="text-xl font-light text-[#0F2C59] md:text-2xl">{value.title}</h3>
                <p className="mt-4 text-sm leading-relaxed text-[#666666] md:text-base">{value.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
      <section className="bg-[#0F2C59] px-6 py-16 text-white md:px-12 md:py-24">
        <div className="mx-auto grid max-w-[1200px] gap-6 md:grid-cols-[1fr_2fr] md:gap-16">
          <h2 className="text-4xl font-light text-white md:text-5xl">{commitment.title}</h2>
          <div>
            {commitmentSubtitle && (
              <p className="mb-6 text-xl font-light text-[#E87A1E] md:text-2xl">{commitmentSubtitle}</p>
            )}
            <div className="space-y-4 text-sm leading-relaxed text-white/80 md:text-base">
              {commitmentBody.map((p, i) => <p key={i}>{p}</p>)}
            </div>
          </div>
        </div>
      </section>
      <section className="bg-[#F4F4F4] py-16 md:py-24">
        <div className="mx-auto grid max-w-[1200px] gap-8 px-6 md:grid-cols-2 md:items-start md:gap-20 md:px-12">
          <h2 className="text-4xl font-light leading-[1.08] text-[#0F2C59] md:text-5xl lg:text-6xl">
            Meet<br />Our Team
          </h2>
          <div>
            <p className="max-w-xl text-base leading-relaxed text-[#666666] md:text-lg">
              {settings.teamIntroBody ||
                "Our experienced leaders bring field knowledge, engineering discipline and personal accountability to every industrial project."}
            </p>
            <Link
              href="/about/our-team"
              className="mt-7 inline-flex bg-[#E87A1E] px-7 py-4 text-xs font-medium uppercase tracking-[0.2em] text-white transition-colors hover:bg-[#C96F12]"
            >
              Meet Our Team
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
