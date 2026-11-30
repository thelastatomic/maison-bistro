import { marqueeWords } from "@/data/content";

/** Faixa tipográfica em movimento lento entre o hero e a seção Sobre. */
export function Marquee() {
  const words = [...marqueeWords, ...marqueeWords];
  return (
    <div className="relative overflow-hidden border-y border-gold/15 bg-ink-900 py-6" aria-hidden>
      <div className="flex w-max animate-marquee items-center motion-reduce:animate-none">
        {words.map((word, i) => (
          <span key={i} className="flex items-center">
            <span className="px-8 font-serif text-2xl font-light whitespace-nowrap text-cream/70 italic sm:text-3xl">
              {word}
            </span>
            <svg viewBox="0 0 12 12" className="h-2.5 w-2.5 text-gold" aria-hidden>
              <path d="M6 0 L7.2 4.8 L12 6 L7.2 7.2 L6 12 L4.8 7.2 L0 6 L4.8 4.8 Z" fill="currentColor" />
            </svg>
          </span>
        ))}
      </div>
    </div>
  );
}
