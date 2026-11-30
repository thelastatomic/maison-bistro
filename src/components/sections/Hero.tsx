"use client";

import { useRef } from "react";
import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { images } from "@/config/images";
import { siteConfig } from "@/config/site";
import { easeElegant } from "@/lib/utils";
import { ButtonLink } from "@/components/ui/Button";

const fadeUp = (delay: number) => ({
  initial: { opacity: 0, y: 36 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 1.1, delay, ease: easeElegant },
});

export function Hero() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const imageY = useTransform(scrollYProgress, [0, 1], ["0%", "18%"]);
  const contentY = useTransform(scrollYProgress, [0, 1], ["0%", "30%"]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.7], [1, 0]);

  return (
    <section
      id="inicio"
      ref={ref}
      aria-labelledby="hero-title"
      className="relative flex min-h-[100svh] items-end overflow-hidden bg-ink"
    >
      {/* Fotografia com zoom lento de entrada e parallax na rolagem */}
      <motion.div style={{ y: imageY }} className="absolute inset-0">
        <motion.div
          initial={{ scale: 1.18, opacity: 0 }}
          animate={{ scale: 1.04, opacity: 1 }}
          transition={{ duration: 2.6, ease: easeElegant }}
          className="absolute inset-0"
        >
          <Image
            src={images.hero.src}
            alt={images.hero.alt}
            fill
            preload
            quality={80}
            sizes="100vw"
            className="object-cover object-[60%_center]"
          />
        </motion.div>
      </motion.div>

      {/* Camadas de contraste para legibilidade */}
      <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-ink via-ink/55 to-ink/30" />
      <div aria-hidden className="absolute inset-0 bg-gradient-to-r from-ink/85 via-ink/30 to-transparent" />

      <motion.div
        style={{ y: contentY, opacity: contentOpacity }}
        className="container-site relative z-10 pt-40 pb-20 sm:pb-24 lg:pb-28"
      >
        <div className="grid items-end gap-12 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <motion.p {...fadeUp(0.5)} className="eyebrow flex items-center gap-4 text-gold">
              <span aria-hidden className="h-px w-12 bg-gold/70" />
              Gastronomia contemporânea · Desde {siteConfig.foundedYear}
            </motion.p>

            <h1
              id="hero-title"
              className="mt-7 font-serif text-[2.9rem] leading-[0.98] font-light tracking-[-0.015em] text-cream sm:text-6xl md:text-7xl lg:text-[5.6rem] xl:text-[6.4rem]"
            >
              <span className="block overflow-hidden pb-1">
                <motion.span
                  className="block"
                  initial={{ y: "105%" }}
                  animate={{ y: "0%" }}
                  transition={{ duration: 1.2, delay: 0.65, ease: easeElegant }}
                >
                  Uma experiência
                </motion.span>
              </span>
              <span className="block overflow-hidden pb-2">
                <motion.span
                  className="block"
                  initial={{ y: "105%" }}
                  animate={{ y: "0%" }}
                  transition={{ duration: 1.2, delay: 0.8, ease: easeElegant }}
                >
                  que vai <em className="font-normal text-gold-light italic">além do sabor.</em>
                </motion.span>
              </span>
            </h1>

            <motion.p
              {...fadeUp(1.1)}
              className="mt-8 max-w-xl text-base leading-relaxed text-cream/75 sm:text-lg"
            >
              No Maison Bistrô, ingredientes da estação encontram técnica clássica e um olhar
              contemporâneo. Uma cozinha internacional servida com calma, luz baixa e atenção a cada detalhe.
            </motion.p>

            <motion.div {...fadeUp(1.25)} className="mt-10 flex flex-col gap-4 sm:flex-row">
              <ButtonLink href="#cardapio" size="lg" icon={<ArrowRight className="h-4 w-4" />}>
                Conheça nosso cardápio
              </ButtonLink>
              <ButtonLink href="#reservas" variant="light" size="lg">
                Reservar uma mesa
              </ButtonLink>
            </motion.div>
          </div>

          <motion.dl
            {...fadeUp(1.45)}
            className="hidden gap-6 border-l border-cream/15 pl-8 text-sm lg:col-span-3 lg:col-start-10 lg:grid"
          >
            <div>
              <dt className="eyebrow text-gold">Jantar</dt>
              <dd className="mt-2 text-cream/80">Terça a sábado · a partir das 19h</dd>
            </div>
            <div>
              <dt className="eyebrow text-gold">Almoço</dt>
              <dd className="mt-2 text-cream/80">Domingo · 12h às 16h</dd>
            </div>
            <div>
              <dt className="eyebrow text-gold">Cozinha</dt>
              <dd className="mt-2 text-cream/80">Internacional contemporânea</dd>
            </div>
          </motion.dl>
        </div>
      </motion.div>

      {/* Indicador de rolagem */}
      <motion.a
        href="#sobre"
        aria-label="Rolar para a próxima seção"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 2 }}
        className="absolute right-6 bottom-8 z-10 hidden flex-col items-center gap-3 text-cream/60 transition-colors hover:text-gold sm:flex lg:right-12"
      >
        <span className="eyebrow [writing-mode:vertical-rl]">Role</span>
        <span className="relative h-14 w-px overflow-hidden bg-cream/20">
          <span className="absolute inset-0 animate-scroll-cue bg-gold" />
        </span>
      </motion.a>
    </section>
  );
}
