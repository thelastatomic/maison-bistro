"use client";

import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { menuCategories, menuItems, type MenuCategoryId } from "@/data/menu";
import { easeElegant } from "@/lib/utils";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { MenuFilter } from "@/components/menu/MenuFilter";
import { MenuCard } from "@/components/menu/MenuCard";

export function MenuSection() {
  const [active, setActive] = useState<MenuCategoryId>("entradas");

  const items = useMemo(() => menuItems.filter((item) => item.category === active), [active]);
  const category = menuCategories.find((c) => c.id === active);

  return (
    <section id="cardapio" aria-labelledby="cardapio-titulo" className="grain relative bg-ink py-24 sm:py-32 lg:py-40">
      <div className="container-site">
        <SectionHeading
          id="cardapio-titulo"
          align="center"
          eyebrow="Cardápio"
          title={
            <>
              Sabores que atravessam <em className="text-gold-light italic">fronteiras</em>
            </>
          }
          description="Um cardápio enxuto, que muda com as estações. Cada prato nasce de um ingrediente no seu melhor momento."
        />

        <Reveal delay={0.2} className="mt-14">
          <MenuFilter categories={menuCategories} active={active} onChange={setActive} />
        </Reveal>

        <div id="painel-cardapio" role="tabpanel" aria-labelledby={`tab-${active}`} className="mt-12">
          <AnimatePresence mode="wait">
            <motion.div
              key={active}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0, transition: { duration: 0.25 } }}
              transition={{ duration: 0.4 }}
            >
              <p className="mb-10 text-center font-serif text-xl text-cream/70 italic">{category?.description}</p>
              <ul className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
                {items.map((item, i) => (
                  <motion.li
                    key={item.id}
                    initial={{ opacity: 0, y: 24 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.7, delay: i * 0.07, ease: easeElegant }}
                  >
                    <MenuCard item={item} />
                  </motion.li>
                ))}
              </ul>
            </motion.div>
          </AnimatePresence>
        </div>

        <Reveal className="mt-14 text-center text-xs tracking-wide text-stone">
          Preços fictícios, apenas para demonstração. Informe restrições alimentares ao fazer sua reserva.
        </Reveal>
      </div>
    </section>
  );
}
