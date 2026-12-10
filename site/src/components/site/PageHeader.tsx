import { Img } from "@/components/Img";

export function PageHeader({ eyebrow, title, image }: { eyebrow?: string; title: string; image?: string }) {
  return (
    <header className="relative overflow-hidden bg-ink pb-16 pt-40 md:pb-24 md:pt-52">
      {image && <Img src={image} alt="" priority className="opacity-40" />}
      <div className="absolute inset-y-0 left-0 w-[10px] bg-accent md:w-[14px]" aria-hidden />
      <div className="relative mx-auto max-w-[1200px] px-8 md:px-12">
        {eyebrow && <p className="eyebrow mb-4 text-white/60">{eyebrow}</p>}
        <h1 className="text-4xl font-light text-white md:text-6xl">{title}</h1>
      </div>
    </header>
  );
}
