import { Clock, MapPin, Navigation, Phone } from "lucide-react";
import { siteConfig } from "@/config/site";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ButtonLink } from "@/components/ui/Button";
import { InstagramIcon } from "@/components/ui/InstagramIcon";
import { DemoTag } from "@/components/ui/DemoTag";
import { StylizedMap } from "@/components/contact/StylizedMap";

export function Contact() {
  const { contact, hours } = siteConfig;

  return (
    <section id="contato" aria-labelledby="contato-titulo" className="bg-linen text-ink">
      <div className="container-site py-24 sm:py-32 lg:py-40">
        <div className="grid gap-16 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-5">
            <SectionHeading
              id="contato-titulo"
              tone="light"
              eyebrow="Contato"
              title={
                <>
                  Venha nos <em className="text-clay italic">visitar</em>
                </>
              }
              description="Estamos à disposição para reservas, eventos privados e experiências personalizadas."
            />

            <div className="mt-12 divide-y divide-ink/10 border-y border-ink/10">
              <Reveal className="flex gap-5 py-7">
                <MapPin className="mt-1 h-5 w-5 shrink-0 text-clay" strokeWidth={1.5} aria-hidden />
                <div>
                  <h3 className="eyebrow flex items-center gap-3 text-earth">
                    Endereço <DemoTag />
                  </h3>
                  <address className="mt-3 font-serif text-2xl leading-snug text-ink not-italic">
                    {contact.address.street}
                    <br />
                    {contact.address.district}
                    <br />
                    <span className="text-earth">{contact.address.city}</span>
                  </address>
                </div>
              </Reveal>

              <Reveal delay={0.05} className="flex gap-5 py-7">
                <Clock className="mt-1 h-5 w-5 shrink-0 text-clay" strokeWidth={1.5} aria-hidden />
                <div className="w-full">
                  <h3 className="eyebrow text-earth">Horário de funcionamento</h3>
                  <dl className="mt-4 space-y-2.5">
                    {hours.map((h) => (
                      <div key={h.days} className="flex items-baseline gap-3 text-[0.9375rem]">
                        <dt className="text-earth">{h.days}</dt>
                        <span aria-hidden className="h-px flex-1 border-b border-dotted border-ink/20" />
                        <dd className="font-medium text-ink">{h.time}</dd>
                      </div>
                    ))}
                  </dl>
                </div>
              </Reveal>

              <Reveal delay={0.1} className="grid gap-7 py-7 sm:grid-cols-2">
                <div className="flex gap-5">
                  <Phone className="mt-1 h-5 w-5 shrink-0 text-clay" strokeWidth={1.5} aria-hidden />
                  <div>
                    <h3 className="eyebrow flex items-center gap-3 text-earth">
                      Telefone <DemoTag>Demo</DemoTag>
                    </h3>
                    <a href={contact.phoneHref} className="mt-3 block font-serif text-xl text-ink transition-colors hover:text-clay">
                      {contact.phoneDisplay}
                    </a>
                  </div>
                </div>
                <div className="flex gap-5">
                  <InstagramIcon className="mt-1 shrink-0 text-clay" size={20} />
                  <div>
                    <h3 className="eyebrow flex items-center gap-3 text-earth">
                      Instagram <DemoTag>Demo</DemoTag>
                    </h3>
                    <a
                      href={contact.instagramUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-3 block font-serif text-xl text-ink transition-colors hover:text-clay"
                    >
                      {contact.instagramHandle}
                    </a>
                  </div>
                </div>
              </Reveal>
            </div>
          </div>

          <Reveal delay={0.15} className="lg:col-span-6 lg:col-start-7">
            <div className="relative h-full min-h-[26rem] overflow-hidden bg-ink">
              <StylizedMap />
              <div className="absolute inset-x-0 bottom-0 flex flex-col gap-5 bg-gradient-to-t from-ink via-ink/90 to-transparent p-6 pt-20 sm:flex-row sm:items-end sm:justify-between sm:p-10 sm:pt-24">
                <div>
                  <p className="eyebrow text-gold">Localização ilustrativa</p>
                  <p className="mt-2 max-w-xs text-sm leading-relaxed text-mist">
                    Mapa decorativo. O endereço do Maison Bistrô é fictício.
                  </p>
                </div>
                <ButtonLink
                  href={contact.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  variant="outline"
                  icon={<Navigation className="h-4 w-4" />}
                >
                  Ver localização
                </ButtonLink>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
