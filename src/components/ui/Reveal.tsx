"use client";

import { motion, type HTMLMotionProps } from "framer-motion";
import { easeElegant } from "@/lib/utils";

interface RevealProps extends HTMLMotionProps<"div"> {
  delay?: number;
  /** Deslocamento vertical inicial em px. */
  y?: number;
  duration?: number;
}

/** Revela o conteúdo suavemente quando entra na área visível. */
export function Reveal({ delay = 0, y = 28, duration = 0.9, children, ...props }: RevealProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "0px 0px -12% 0px" }}
      transition={{ duration, delay, ease: easeElegant }}
      {...props}
    >
      {children}
    </motion.div>
  );
}

/** Revela imagens com uma "cortina" que se abre. */
export function RevealImage({ delay = 0, children, className, ...props }: Omit<RevealProps, "y">) {
  return (
    <motion.div
      className={className}
      initial={{ clipPath: "inset(12% 12% 12% 12%)", opacity: 0 }}
      whileInView={{ clipPath: "inset(0% 0% 0% 0%)", opacity: 1 }}
      viewport={{ once: true, margin: "0px 0px -10% 0px" }}
      transition={{ duration: 1.3, delay, ease: easeElegant }}
      {...props}
    >
      {children}
    </motion.div>
  );
}
