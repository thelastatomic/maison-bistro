/** Junta classes condicionalmente, ignorando valores falsos. */
export function cn(...classes: Array<string | false | null | undefined>): string {
  return classes.filter(Boolean).join(" ");
}

/** Curva de animação usada em todo o site. */
export const easeElegant = [0.22, 1, 0.36, 1] as const;
