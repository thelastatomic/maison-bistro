import type { ComponentPropsWithoutRef, ReactNode } from "react";
import { cn } from "@/lib/utils";

type Variant = "primary" | "outline" | "light" | "ghost";
type Size = "sm" | "md" | "lg";

const base =
  "group relative inline-flex items-center justify-center gap-3 overflow-hidden whitespace-nowrap font-sans font-semibold uppercase tracking-[0.22em] transition-colors duration-500 ease-[var(--ease-elegant)] disabled:pointer-events-none disabled:opacity-50";

const variants: Record<Variant, string> = {
  primary: "bg-gold text-ink hover:text-ink",
  outline: "border border-gold/60 text-cream hover:border-gold hover:text-ink",
  light: "border border-cream/30 text-cream hover:border-cream hover:text-ink",
  ghost: "text-cream hover:text-gold-light",
};

/** Camada que "preenche" o botão no hover. */
const fills: Record<Variant, string> = {
  primary: "bg-gold-light",
  outline: "bg-gold",
  light: "bg-cream",
  ghost: "hidden",
};

const sizes: Record<Size, string> = {
  sm: "h-10 px-5 text-[0.625rem]",
  md: "h-12 px-7 text-[0.6875rem]",
  lg: "h-14 px-9 text-[0.6875rem]",
};

interface CommonProps {
  variant?: Variant;
  size?: Size;
  icon?: ReactNode;
  children: ReactNode;
  className?: string;
}

function Inner({ variant, icon, children }: Pick<CommonProps, "variant" | "icon" | "children">) {
  return (
    <>
      <span
        aria-hidden
        className={cn(
          "absolute inset-0 -z-0 origin-left scale-x-0 transition-transform duration-500 ease-[var(--ease-elegant)] group-hover:scale-x-100",
          fills[variant ?? "primary"],
        )}
      />
      <span className="relative z-10">{children}</span>
      {icon && (
        <span className="relative z-10 transition-transform duration-500 ease-[var(--ease-elegant)] group-hover:translate-x-1">
          {icon}
        </span>
      )}
    </>
  );
}

type LinkButtonProps = CommonProps & Omit<ComponentPropsWithoutRef<"a">, keyof CommonProps>;
type NativeButtonProps = CommonProps & Omit<ComponentPropsWithoutRef<"button">, keyof CommonProps>;

export function ButtonLink({ variant = "primary", size = "md", icon, children, className, ...props }: LinkButtonProps) {
  return (
    <a className={cn(base, variants[variant], sizes[size], className)} {...props}>
      <Inner variant={variant} icon={icon}>
        {children}
      </Inner>
    </a>
  );
}

export function Button({ variant = "primary", size = "md", icon, children, className, type = "button", ...props }: NativeButtonProps) {
  return (
    <button type={type} className={cn(base, variants[variant], sizes[size], className)} {...props}>
      <Inner variant={variant} icon={icon}>
        {children}
      </Inner>
    </button>
  );
}
