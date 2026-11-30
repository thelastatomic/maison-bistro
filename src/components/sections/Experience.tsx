import Image from "next/image";
import { galleryItems } from "@/data/content";
import { cn } from "@/lib/utils";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal, RevealImage } from "@/components/ui/Reveal";
import { ParallaxBand } from "@/components/experience/ParallaxBand";

export function Experience() {
  return (
    <section id="experiencia" aria-labelledby="experiencia-titulo" className="bg-sand text-ink">
      <div className="container-site py-24 sm:py-32 lg:py-40">
        <div className="grid items-end gap-8 lg:grid-cols-12">
          <SectionHeading
            id="experiencia-titulo"
            tone="light"
            eyebrow="A experiência"
            className="lg:col-span-7"
            title={
              <>
                Um ambiente pensado para <em className="text-clay italic">desacelerar</em>
              </>
            }
          />
          <Reveal delay={0.2} className="lg:col-span-4 lg:col-start-9">
            <p className="text-[1.0625rem] leading-relaxed text-earth">
              Madeira escura, couro envelhecido, luz quente e uma cozinha aberta que transforma o preparo em
              espetáculo discreto. Cada canto do Maison foi desenhado para que o tempo passe mais devagar.
            </p>
          </Reveal>
        </div>

        <ul className="mt-16 grid gap-4 sm:gap-5 md:auto-rows-[17rem] md:grid-cols-12 lg:auto-rows-[21rem]">
          {galleryItems.map((item, i) => (
            <li key={item.label} className={cn("relative", item.className)}>
              <RevealImage delay={(i % 3) * 0.12} className="group relative h-full w-full overflow-hidden">
                <figure className="h-full w-full">
                  <Image
                    src={item.src}
                    alt={item.alt}
                    fill
                    quality={70}
                    sizes={i === 0 ? "(min-width: 768px) 58vw, 100vw" : "(min-width: 768px) 40vw, 100vw"}
                    className="object-cover transition-transform duration-[1.8s] ease-[var(--ease-elegant)] group-hover:scale-[1.06]"
                  />
                  <div
                    aria-hidden
                    className="absolute inset-0 bg-gradient-to-t from-ink/75 via-ink/5 to-transparent opacity-80 transition-opacity duration-700 group-hover:opacity-100"
                  />
                  <figcaption className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-6 text-cream sm:p-7">
                    <div>
                      <span className="eyebrow text-gold-light">{item.label}</span>
                      <p className="mt-2 font-serif text-2xl leading-tight font-light sm:text-[1.7rem]">{item.caption}</p>
                    </div>
                    <span className="font-serif text-sm text-cream/60 italic">0{i + 1}</span>
                  </figcaption>
                </figure>
              </RevealImage>
            </li>
          ))}
        </ul>
      </div>

      <ParallaxBand />
    </section>
  );
}
