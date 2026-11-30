import { ArrowUp } from "lucide-react";
import { navItems, siteConfig } from "@/config/site";
import { Logo } from "@/components/ui/Logo";
import { ButtonLink } from "@/components/ui/Button";
import { InstagramIcon } from "@/components/ui/InstagramIcon";

export function Footer() {
  const { contact, hours, studio } = siteConfig;
  const year = new Date().getFullYear();

  return (
    <footer className="grain relative bg-ink text-cream" aria-labelledby="rodape-titulo">
      <h2 id="rodape-titulo" className="sr-only">
        Rodapé
      </h2>

      {/* Chamada final */}
      <div className="container-site border-b border-cream/[0.08] py-20 text-center sm:py-28">
        <p className="eyebrow text-gold">Até breve</p>
        <p className="mx-auto mt-6 max-w-3xl font-serif text-4xl leading-[1.05] font-light text-balance sm:text-6xl">
          Sua próxima noite memorável <em className="text-gold-light italic">começa à mesa.</em>
        </p>
        <ButtonLink href="#reservas" size="lg" className="mt-10">
          Reservar uma mesa
        </ButtonLink>
      </div>

      <div className="container-site grid gap-12 py-16 sm:grid-cols-2 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <Logo />
          <p className="mt-6 max-w-xs text-sm leading-relaxed text-mist">
            Restaurante contemporâneo de gastronomia internacional. Ingredientes da estação, técnica clássica e
            hospitalidade acolhedora.
          </p>
          <a
            href={contact.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Instagram demonstrativo ${contact.instagramHandle}`}
            className="mt-6 inline-grid h-11 w-11 place-items-center border border-cream/15 text-cream transition-colors hover:border-gold hover:text-gold"
          >
            <InstagramIcon />
          </a>
        </div>

        <nav aria-label="Navegação do rodapé" className="lg:col-span-2">
          <h3 className="eyebrow text-gold">Navegação</h3>
          <ul className="mt-6 space-y-3 text-sm">
            {navItems.map((item) => (
              <li key={item.id}>
                <a href={item.href} className="text-mist transition-colors hover:text-cream">
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="lg:col-span-3">
          <h3 className="eyebrow text-gold">Contato (fictício)</h3>
          <address className="mt-6 space-y-3 text-sm leading-relaxed text-mist not-italic">
            <p>
              {contact.address.street}, {contact.address.district}
              <br />
              {contact.address.city}
            </p>
            <p>
              <a href={contact.phoneHref} className="transition-colors hover:text-cream">
                {contact.phoneDisplay}
              </a>
            </p>
            <p>{contact.email}</p>
          </address>
        </div>

        <div className="lg:col-span-3">
          <h3 className="eyebrow text-gold">Horários</h3>
          <dl className="mt-6 space-y-2 text-sm">
            {hours.map((h) => (
              <div key={h.days} className="flex justify-between gap-4">
                <dt className="text-mist">{h.days}</dt>
                <dd className="text-cream">{h.time}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>

      <div className="border-t border-cream/[0.08]">
        <div className="container-site flex flex-col gap-6 py-8 text-xs text-stone md:flex-row md:items-center md:justify-between">
          <p className="max-w-2xl leading-relaxed">
            © {year} {siteConfig.name}. Projeto demonstrativo desenvolvido por{" "}
            <span className="text-cream">{studio.name}</span>. Restaurante, endereço, telefone, preços e demais
            informações são fictícios. Fotografias ilustrativas: Unsplash.
          </p>
          <a
            href="#inicio"
            className="group inline-flex items-center gap-3 self-start tracking-[0.2em] uppercase transition-colors hover:text-gold md:self-auto"
          >
            Voltar ao topo
            <span className="grid h-9 w-9 place-items-center border border-cream/15 transition-colors group-hover:border-gold">
              <ArrowUp className="h-3.5 w-3.5 transition-transform duration-500 group-hover:-translate-y-0.5" />
            </span>
          </a>
        </div>
      </div>
    </footer>
  );
}
