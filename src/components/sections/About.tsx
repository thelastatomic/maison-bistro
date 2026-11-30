import Image from "next/image";
import { images } from "@/config/images";
import { siteConfig } from "@/config/site";
import { aboutPillars, aboutStats } from "@/data/content";
import { Reveal, RevealImage } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function About() {
  return (
    <section id="sobre" aria-labelledby="sobre-titulo" className="relative overflow-hidden bg-cream text-ink">
      <div className="container-site py-24 sm:py-32 lg:py-40">
        {/* Bloco editorial: texto + composição de imagens */}
        <div className="grid gap-16 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-5 lg:pt-10">
            <SectionHeading
              id="sobre-titulo"
              tone="light"
              eyebrow="Nossa história"
              title={
                <>
                  Uma cozinha de autor, guiada pelo <em className="text-clay italic">tempo</em> e pela estação.
                </>
              }
            />

            <Reveal delay={0.2} className="mt-10 space-y-5 text-[1.0625rem] leading-relaxed text-earth">
              <p>
                <span className="float-left mt-1 mr-3 font-serif text-[4.2rem] leading-[0.8] text-clay">O</span>
                Maison Bistrô nasceu em {siteConfig.foundedYear} do desejo de criar um lugar onde a alta
                gastronomia fosse, antes de tudo, acolhedora. Uma casa para encontros sem pressa, onde o
                serviço é atento e cada prato conta de onde veio.
              </p>
              <p>
                Nossa cozinha percorre a França, o Mediterrâneo e a Ásia, sempre com ingredientes
                brasileiros de pequenos produtores. O resultado é uma culinária internacional,
                elegante e honesta — sem artifícios, com muito sabor.
              </p>
            </Reveal>

            <Reveal delay={0.3}>
              <dl className="mt-12 grid grid-cols-3 gap-6 border-t border-ink/10 pt-8">
                {aboutStats.map((stat) => (
                  <div key={stat.label}>
                    <dt className="sr-only">{stat.label}</dt>
                    <dd>
                      <span className="block font-serif text-4xl font-light text-ink sm:text-5xl">{stat.value}</span>
                      <span className="mt-2 block text-[0.6875rem] font-medium tracking-[0.18em] text-earth/80 uppercase">
                        {stat.label}
                      </span>
                    </dd>
                  </div>
                ))}
              </dl>
            </Reveal>
          </div>

          <div className="relative lg:col-span-6 lg:col-start-7">
            <div className="relative grid grid-cols-6 gap-4 sm:gap-6">
              <RevealImage className="relative col-span-6 aspect-[4/5] overflow-hidden sm:col-span-4">
                <Image
                  src={images.about.main.src}
                  alt={images.about.main.alt}
                  fill
                  sizes="(min-width: 1024px) 34vw, (min-width: 640px) 66vw, 100vw"
                  className="object-cover transition-transform duration-[1.6s] ease-[var(--ease-elegant)] hover:scale-105"
                />
              </RevealImage>

              <div className="col-span-6 flex flex-col gap-4 sm:col-span-2 sm:gap-6 sm:pt-24">
                <RevealImage delay={0.15} className="relative aspect-[3/4] overflow-hidden">
                  <Image
                    src={images.about.secondary.src}
                    alt={images.about.secondary.alt}
                    fill
                    sizes="(min-width: 1024px) 16vw, (min-width: 640px) 33vw, 100vw"
                    className="object-cover transition-transform duration-[1.6s] ease-[var(--ease-elegant)] hover:scale-105"
                  />
                </RevealImage>
                <Reveal delay={0.3} className="border border-clay/30 p-5">
                  <p className="font-serif text-lg leading-snug text-ink italic">
                    “Cozinhar é escolher o que deixar de fora.”
                  </p>
                  <p className="eyebrow mt-3 text-clay">Filosofia da casa</p>
                </Reveal>
              </div>
            </div>

            {/* Selo */}
            <div
              aria-hidden
              className="absolute top-6 -left-4 hidden h-28 w-28 place-items-center rounded-full bg-ink text-center text-cream shadow-xl sm:grid lg:-left-12"
            >
              <div>
                <span className="block font-serif text-3xl leading-none text-gold-light italic">
                  {siteConfig.foundedYear}
                </span>
                <span className="mt-1 block text-[0.55rem] tracking-[0.3em] uppercase">Desde</span>
              </div>
            </div>
          </div>
        </div>

        {/* Pilares */}
        <div className="mt-24 grid gap-px overflow-hidden border border-ink/10 bg-ink/10 sm:mt-32 md:grid-cols-3">
          {aboutPillars.map((pillar, i) => (
            <Reveal key={pillar.number} delay={i * 0.1} className="group bg-cream p-8 transition-colors duration-700 hover:bg-linen sm:p-10 lg:p-12">
              <span className="font-serif text-5xl font-light text-clay/50 transition-colors duration-500 group-hover:text-clay">
                {pillar.number}
              </span>
              <h3 className="mt-8 font-serif text-[1.75rem] leading-tight text-ink">{pillar.title}</h3>
              <span aria-hidden className="mt-5 block h-px w-10 bg-clay/50 transition-all duration-700 group-hover:w-20" />
              <p className="mt-5 leading-relaxed text-earth">{pillar.text}</p>
            </Reveal>
          ))}
        </div>

        {/* Faixa com imagem de detalhe */}
        <div className="mt-24 grid items-center gap-10 sm:mt-32 md:grid-cols-12">
          <RevealImage className="relative aspect-[16/10] overflow-hidden md:col-span-7">
            <Image
              src={images.about.detail.src}
              alt={images.about.detail.alt}
              fill
              sizes="(min-width: 768px) 58vw, 100vw"
              className="object-cover transition-transform duration-[1.6s] ease-[var(--ease-elegant)] hover:scale-105"
            />
          </RevealImage>
          <Reveal delay={0.15} className="md:col-span-4 md:col-start-9">
            <p className="eyebrow text-clay">Ingredientes</p>
            <p className="mt-5 font-serif text-3xl leading-tight font-light text-ink sm:text-4xl">
              Do produtor à mesa em poucas horas. Pescados do dia, hortas orgânicas e queijos de pequenas
              queijarias.
            </p>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
