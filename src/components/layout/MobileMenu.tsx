"use client";

import { useEffect, useRef } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, X } from "lucide-react";
import { navItems, siteConfig } from "@/config/site";
import { cn, easeElegant } from "@/lib/utils";
import { Logo } from "@/components/ui/Logo";
import { ButtonLink } from "@/components/ui/Button";
import { InstagramIcon } from "@/components/ui/InstagramIcon";

interface MobileMenuProps {
  open: boolean;
  onClose: () => void;
  active: string | null;
}

export function MobileMenu({ open, onClose, active }: MobileMenuProps) {
  const closeRef = useRef<HTMLButtonElement>(null);

  // Trava a rolagem, foca o botão de fechar e permite fechar com Esc.
  useEffect(() => {
    if (!open) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();

    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKey);
    };
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          id="menu-mobile"
          role="dialog"
          aria-modal="true"
          aria-label="Menu de navegação"
          initial={{ clipPath: "inset(0 0 100% 0)" }}
          animate={{ clipPath: "inset(0 0 0% 0)" }}
          exit={{ clipPath: "inset(0 0 100% 0)" }}
          transition={{ duration: 0.8, ease: easeElegant }}
          className="grain fixed inset-0 z-[60] flex flex-col bg-ink-900 lg:hidden"
        >
          <div className="container-site flex items-center justify-between py-5">
            <a href="#inicio" onClick={onClose} aria-label="Voltar ao início">
              <Logo />
            </a>
            <button
              ref={closeRef}
              type="button"
              onClick={onClose}
              className="grid h-11 w-11 place-items-center border border-cream/15 text-cream transition-colors hover:border-gold hover:text-gold"
              aria-label="Fechar menu"
            >
              <X className="h-5 w-5" strokeWidth={1.5} />
            </button>
          </div>

          <nav aria-label="Navegação mobile" className="container-site flex flex-1 flex-col justify-center">
            <ul className="space-y-1">
              {navItems.map((item, i) => (
                <motion.li
                  key={item.id}
                  initial={{ opacity: 0, y: 32 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.7, delay: 0.25 + i * 0.07, ease: easeElegant }}
                >
                  <a
                    href={item.href}
                    onClick={onClose}
                    className={cn(
                      "group flex items-baseline gap-5 border-b border-cream/[0.07] py-4 font-serif text-[2.6rem] leading-none font-light transition-colors sm:text-6xl",
                      active === item.id ? "text-gold-light" : "text-cream hover:text-gold-light",
                    )}
                  >
                    <span className="font-sans text-[0.625rem] font-semibold tracking-[0.3em] text-gold">
                      0{i + 1}
                    </span>
                    {item.label}
                    <ArrowUpRight
                      className="ml-auto h-6 w-6 self-center text-gold opacity-0 transition-opacity group-hover:opacity-100"
                      strokeWidth={1.25}
                      aria-hidden
                    />
                  </a>
                </motion.li>
              ))}
            </ul>
          </nav>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.7 }}
            className="container-site flex flex-col gap-6 pt-6 pb-10"
          >
            <ButtonLink href="#reservas" onClick={onClose} size="lg" className="w-full">
              Reservar uma mesa
            </ButtonLink>
            <div className="flex items-center justify-between text-xs text-stone">
              <span>{siteConfig.hours[1].days} · {siteConfig.hours[1].time}</span>
              <a
                href={siteConfig.contact.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 transition-colors hover:text-gold"
                aria-label={`Instagram demonstrativo ${siteConfig.contact.instagramHandle}`}
              >
                <InstagramIcon size={16} />
                {siteConfig.contact.instagramHandle}
              </a>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
