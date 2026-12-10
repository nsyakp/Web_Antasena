import type { Metadata } from "next";
import { getSettings } from "@/lib/queries";
import { paragraphs } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "Privacy policy for PT Antasena HDD Nusantara.",
};

export default async function PrivacyPolicyPage() {
  const settings = await getSettings();
  const content = paragraphs(settings.privacyPolicyText);

  return (
    <section className="bg-[#F4F4F4] px-6 pb-20 pt-32 md:px-12 md:pb-28 md:pt-40">
      <div className="mx-auto max-w-[900px] border-t-2 border-[#EB8624] bg-white px-6 py-12 md:px-12 md:py-16">
        <p className="text-[11px] font-medium uppercase tracking-[0.18em] text-[#EB8624]">PT Antasena HDD Nusantara</p>
        <h1 className="mt-4 text-4xl font-light text-[#0E305D] md:text-5xl">Privacy Policy</h1>
        <div className="mt-8 space-y-5 text-base leading-[1.85] text-[#666666]">
          {content.map((paragraph, index) => (
            <p key={index}>{paragraph}</p>
          ))}
        </div>
      </div>
    </section>
  );
}
