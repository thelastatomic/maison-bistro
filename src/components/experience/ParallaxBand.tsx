"use client";

import { useRef } from "react";
import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";
import { images } from "@/config/images";
import { Reveal } from "@/components/ui/Reveal";

/** Faixa de imagem em largura total com parallax e citação. */
export function ParallaxBand() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["-12%", "12%"]);

  return (
    <div ref={ref} className="relative h-[70svh] min-h-[28rem] overflow-hidden bg-ink">
      <motion.div style={{ y }} className="absolute -inset-y-[14%] inset-x-0">
        <Image
          src={images.experience.band.src}
          alt={images.experience.band.alt}
          fill
          quality={70}
          sizes="100vw"
          className="object-cover"
        />
      </motion.div>
      <div aria-hidden className="absolute inset-0 bg-ink/60" />

      <div className="container-site relative z-10 flex h-full flex-col items-center justify-center text-center">
        <Reveal>
          <svg viewBox="0 0 12 12" className="mx-auto h-3 w-3 text-gold" aria-hidden>
            <path d="M6 0 L7.2 4.8 L12 6 L7.2 7.2 L6 12 L4.8 7.2 L0 6 L4.8 4.8 Z" fill="currentColor" />
          </svg>
        </Reveal>
        <Reveal delay={0.1}>
          <blockquote className="mt-8 max-w-4xl font-serif text-4xl leading-[1.1] font-light text-cream text-balance sm:text-6xl lg:text-7xl">
            Cada mesa guarda uma <em className="text-gold-light italic">história</em>. A sua começa aqui.
          </blockquote>
        </Reveal>
        <Reveal delay={0.2}>
          <p className="eyebrow mt-10 text-cream/70">Maison Bistrô</p>
        </Reveal>
      </div>
    </div>
  );
}
