"use client";

import { motion } from "framer-motion";
import type { MenuCategory, MenuCategoryId } from "@/data/menu";
import { cn } from "@/lib/utils";

interface MenuFilterProps {
  categories: MenuCategory[];
  active: MenuCategoryId;
  onChange: (id: MenuCategoryId) => void;
}

/** Abas de categoria do cardápio, com indicador animado. */
export function MenuFilter({ categories, active, onChange }: MenuFilterProps) {
  return (
    <div
      role="tablist"
      aria-label="Categorias do cardápio"
      className="no-scrollbar -mx-5 flex gap-2 overflow-x-auto px-5 sm:mx-0 sm:flex-wrap sm:justify-center sm:px-0"
    >
      {categories.map((category) => {
        const isActive = category.id === active;
        return (
          <button
            key={category.id}
            id={`tab-${category.id}`}
            role="tab"
            type="button"
            aria-selected={isActive}
            aria-controls="painel-cardapio"
            onClick={() => onChange(category.id)}
            className={cn(
              "relative shrink-0 px-6 py-3.5 text-[0.6875rem] font-semibold tracking-[0.22em] uppercase transition-colors duration-500",
              isActive ? "text-ink" : "text-cream/70 hover:text-cream",
            )}
          >
            {isActive && (
              <motion.span
                layoutId="menu-filter-pill"
                className="absolute inset-0 bg-gold"
                transition={{ type: "spring", stiffness: 380, damping: 34 }}
              />
            )}
            {!isActive && <span aria-hidden className="absolute inset-0 border border-cream/15" />}
            <span className="relative z-10">{category.label}</span>
          </button>
        );
      })}
    </div>
  );
}
