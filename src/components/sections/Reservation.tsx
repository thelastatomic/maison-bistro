import Image from "next/image";
import { images } from "@/config/images";
import { siteConfig } from "@/config/site";
import { Reveal, RevealImage } from "@/components/ui/Reveal";
import { ReservationForm } from "@/components/reservation/ReservationForm";

export function Reservation() {
  return (
    <section id="reservas" aria-labelledby="reservas-titulo" className="grain relative bg-ink-900">
      <div className="grid grid-cols-1 lg:min-h-screen lg:grid-cols-2">
        {/* Imagem */}
        <RevealImage className="relative min-h-[22rem] overflow-hidden sm:min-h-[30rem] lg:min-h-full">
          <Image
            src={images.reservation.src}
            alt={images.reservation.alt}
            fill
            quality={70}
            sizes="(min-width: 1024px) 50vw, 100vw"
            className="object-cover"
          />
          <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-ink via-ink/50 to-ink/10" />
          <div aria-hidden className="absolute inset-0 hidden bg-gradient-to-r from-transparent via-transparent to-ink-900 lg:block" />

          <div className="absolute inset-x-0 bottom-0 p-6 sm:p-10 lg:p-14">
            <p className="eyebrow text-gold-light">Horários</p>
            <dl className="mt-5 grid max-w-md grid-cols-2 gap-x-8 gap-y-4 text-sm">
              {siteConfig.hours.map((h) => (
                <div key={h.days}>
                  <dt className="text-cream/60">{h.days}</dt>
                  <dd className="mt-1 font-serif text-xl text-cream">{h.time}</dd>
                </div>
              ))}
            </dl>
          </div>
        </RevealImage>

        {/* Formulário */}
        <div className="flex min-w-0 items-center">
          <div className="w-full min-w-0 px-5 py-20 sm:px-10 sm:py-24 lg:px-16 xl:px-24">
            <Reveal>
              <p className="eyebrow flex items-center gap-4 text-gold">
                <span aria-hidden className="h-px w-10 bg-gold/60" />
                Reservas
              </p>
            </Reveal>
            <Reveal delay={0.08}>
              <h2
                id="reservas-titulo"
                className="mt-6 font-serif text-[2.6rem] leading-[1.02] font-light text-cream sm:text-6xl"
              >
                Reserve sua <em className="text-gold-light italic">mesa</em>
              </h2>
            </Reveal>
            <Reveal delay={0.16}>
              <p className="mt-6 max-w-lg leading-relaxed text-mist">
                Preencha os dados abaixo e enviaremos sua solicitação pelo WhatsApp. A confirmação é feita pela
                nossa equipe em poucos minutos.
              </p>
            </Reveal>
            <Reveal delay={0.24} className="mt-12">
              <ReservationForm />
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
