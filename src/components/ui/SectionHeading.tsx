import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
import { Reveal } from "./Reveal";

interface SectionHeadingProps {
  id?: string;
  eyebrow: string;
  title: ReactNode;
  description?: ReactNode;
  align?: "left" | "center";
  tone?: "dark" | "light";
  className?: string;
}

/**
 * Cabeçalho padrão de seção: rótulo numerado, título serifado e texto de apoio.
 * tone="dark" → para fundos escuros; tone="light" → para fundos claros.
 */
export function SectionHeading({
  id,
  eyebrow,
  title,
  description,
  align = "left",
  tone = "dark",
  className,
}: SectionHeadingProps) {
  const centered = align === "center";
  return (
    <div className={cn("max-w-3xl", centered && "mx-auto text-center", className)}>
      <Reveal>
        <p
          className={cn(
            "eyebrow flex items-center gap-4",
            centered && "justify-center",
            tone === "dark" ? "text-gold" : "text-clay",
          )}
        >
          <span aria-hidden className={cn("h-px w-10", tone === "dark" ? "bg-gold/60" : "bg-clay/60")} />
          {eyebrow}
          {centered && (
            <span aria-hidden className={cn("h-px w-10", tone === "dark" ? "bg-gold/60" : "bg-clay/60")} />
          )}
        </p>
      </Reveal>
      <Reveal delay={0.08}>
        <h2
          id={id}
          className={cn(
            "mt-6 font-serif text-[2.6rem] leading-[1.02] font-light tracking-[-0.01em] text-balance sm:text-6xl lg:text-[4.25rem]",
            tone === "dark" ? "text-cream" : "text-ink",
          )}
        >
          {title}
        </h2>
      </Reveal>
      {description && (
        <Reveal delay={0.16}>
          <p
            className={cn(
              "mt-6 text-base leading-relaxed text-pretty sm:text-lg",
              centered && "mx-auto max-w-2xl",
              tone === "dark" ? "text-mist" : "text-earth",
            )}
          >
            {description}
          </p>
        </Reveal>
      )}
    </div>
  );
}
