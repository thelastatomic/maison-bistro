"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Info, X } from "lucide-react";
import { siteConfig } from "@/config/site";
import { easeElegant } from "@/lib/utils";

/** Aviso fixo e discreto de que o site é um projeto demonstrativo. */
export function DemoBanner() {
  const [open, setOpen] = useState(true);

  return (
    <AnimatePresence>
      {open && (
        <motion.aside
          aria-label="Aviso de projeto demonstrativo"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 16 }}
          transition={{ duration: 0.6, delay: 1.6, ease: easeElegant }}
          className="fixed bottom-4 left-4 z-40 flex max-w-[calc(100vw-2rem)] items-center gap-3 border border-gold/25 bg-ink/85 py-2.5 pr-2 pl-4 text-[0.6875rem] text-mist shadow-2xl shadow-black/40 backdrop-blur-md sm:bottom-6 sm:left-6"
        >
          <Info className="h-3.5 w-3.5 shrink-0 text-gold" aria-hidden />
          <p className="leading-snug">
            <span className="text-cream">Projeto demonstrativo</span> · {siteConfig.studio.name}. Restaurante e
            dados fictícios.
          </p>
          <button
            type="button"
            onClick={() => setOpen(false)}
            className="grid h-7 w-7 shrink-0 place-items-center text-stone transition-colors hover:text-cream"
            aria-label="Fechar aviso"
          >
            <X className="h-3.5 w-3.5" />
          </button>
        </motion.aside>
      )}
    </AnimatePresence>
  );
}
