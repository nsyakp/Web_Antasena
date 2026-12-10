import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { Img } from "@/components/Img";
import { resolveIcon } from "@/lib/icons";

type ServiceItem = { id: string; title: string; slug: string; shortDescription: string; iconName: string; heroImageUrl: string };

export function ServiceDirectory({ services, image }: { services: ServiceItem[]; image: string }) {
  if (!services.length) return null;

  return (
    <section className="bg-white py-16 md:py-24">
      <div className="mx-auto grid max-w-[1200px] gap-10 px-6 md:grid-cols-2 md:gap-16 md:px-12">
        <div className="group relative flex min-h-[280px] items-end overflow-hidden bg-[#0F2C59] p-8 md:min-h-[440px] md:p-12">
          <Img src={image} alt="" sizes="(min-width:768px) 50vw, 100vw" className="opacity-20" />
          <div className="pointer-events-none absolute inset-0 bg-[#0F2C59]/55" aria-hidden />
          <h2 className="relative z-10 max-w-sm text-4xl font-light leading-tight text-white md:text-6xl">Our Services</h2>
        </div>

        <div className="divide-y divide-black/10">
          {services.map((service) => {
            const Icon = resolveIcon(service.iconName);
            return (
              <article key={service.id} className="py-6 first:pt-0 last:pb-0">
                <div className="flex items-start gap-4">
                  <Icon className="mt-1 shrink-0 text-[#E87A1E]" size={26} strokeWidth={1.25} aria-hidden />
                  <div>
                    <h3 className="text-xl font-light text-[#0F2C59] md:text-2xl">{service.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#666666]">{service.shortDescription}</p>
                    <Link
                      href={`/services/${service.slug}`}
                      className="group mt-4 inline-flex items-center gap-2 text-xs font-medium uppercase tracking-[0.16em] text-[#E87A1E]"
                    >
                      Learn More <ChevronRight size={16} className="transition-transform group-hover:translate-x-1" aria-hidden />
                    </Link>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
