import Image from "next/image";
import { formatPrice, type MenuItem } from "@/data/menu";

/** Cartão de item do cardápio. */
export function MenuCard({ item }: { item: MenuItem }) {
  return (
    <article className="group flex h-full flex-col bg-ink-800 ring-1 ring-cream/[0.06] transition-[box-shadow,transform] duration-700 ease-[var(--ease-elegant)] hover:-translate-y-1 hover:ring-gold/30">
      <div className="relative aspect-[4/3] overflow-hidden">
        <Image
          src={item.image}
          alt={item.imageAlt}
          fill
          quality={70}
          sizes="(min-width: 1280px) 28vw, (min-width: 768px) 45vw, 100vw"
          className="object-cover transition-transform duration-[1.4s] ease-[var(--ease-elegant)] group-hover:scale-[1.06]"
        />
        <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-ink-800/70 via-transparent to-transparent" />
        {item.tags && item.tags.length > 0 && (
          <ul className="absolute top-4 left-4 flex flex-wrap gap-2" aria-label="Destaques">
            {item.tags.map((tag) => (
              <li
                key={tag}
                className="bg-ink/75 px-2.5 py-1 text-[0.6rem] font-semibold tracking-[0.18em] text-gold-light uppercase backdrop-blur-sm"
              >
                {tag}
              </li>
            ))}
          </ul>
        )}
      </div>

      <div className="flex flex-1 flex-col p-6 sm:p-7">
        <div className="flex items-baseline gap-4">
          <h3 className="font-serif text-[1.6rem] leading-tight text-cream">{item.name}</h3>
          <span aria-hidden className="mb-1.5 h-px flex-1 border-b border-dotted border-cream/20" />
          <p className="font-serif text-xl whitespace-nowrap text-gold-light">
            <span className="sr-only">Preço: </span>
            {formatPrice(item.price)}
          </p>
        </div>
        <p className="mt-3 text-[0.9375rem] leading-relaxed text-mist">{item.description}</p>
      </div>
    </article>
  );
}
