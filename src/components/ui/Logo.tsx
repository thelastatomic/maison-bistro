import { cn } from "@/lib/utils";

interface LogoProps {
  className?: string;
  /** Exibe a linha "Bistrô" abaixo do nome. */
  withTagline?: boolean;
}

/** Monograma + logotipo tipográfico Maison Bistrô. */
export function Logo({ className, withTagline = true }: LogoProps) {
  return (
    <span className={cn("inline-flex items-center gap-3", className)}>
      <svg viewBox="0 0 40 40" className="h-9 w-9 shrink-0 text-gold" aria-hidden>
        <circle cx="20" cy="20" r="19" fill="none" stroke="currentColor" strokeWidth="0.75" />
        <circle cx="20" cy="20" r="15.5" fill="none" stroke="currentColor" strokeWidth="0.4" opacity="0.6" />
        <text
          x="20"
          y="25.5"
          textAnchor="middle"
          fontFamily="var(--font-cormorant), Georgia, serif"
          fontSize="15"
          fontStyle="italic"
          fill="currentColor"
        >
          M
        </text>
      </svg>
      <span className="flex flex-col leading-none">
        <span className="font-serif text-[1.55rem] font-medium tracking-[0.04em] text-cream">Maison</span>
        {withTagline && (
          <span className="mt-1 font-sans text-[0.55rem] font-semibold uppercase tracking-[0.55em] text-gold">
            Bistrô
          </span>
        )}
      </span>
    </span>
  );
}
