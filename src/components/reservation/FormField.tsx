import type { ReactNode } from "react";
import { AlertCircle } from "lucide-react";
import { cn } from "@/lib/utils";

interface FormFieldProps {
  id: string;
  label: string;
  icon?: ReactNode;
  error?: string;
  optional?: boolean;
  valid?: boolean;
  className?: string;
  children: ReactNode;
}

/** Envolve um campo com rótulo, ícone, estado de erro e mensagem acessível. */
export function FormField({ id, label, icon, error, optional, valid, className, children }: FormFieldProps) {
  return (
    <div className={cn("group/field", className)}>
      <label htmlFor={id} className="eyebrow flex items-center justify-between text-cream/60">
        <span>{label}</span>
        {optional && <span className="tracking-[0.15em] text-stone normal-case">opcional</span>}
      </label>
      <div
        className={cn(
          "relative mt-3 flex items-center border-b transition-colors duration-500",
          error
            ? "border-red-400/70"
            : valid
              ? "border-gold/70"
              : "border-cream/20 focus-within:border-gold group-hover/field:border-cream/40",
        )}
      >
        {icon && (
          <span
            aria-hidden
            className={cn(
              "pointer-events-none mr-3 shrink-0 transition-colors",
              error ? "text-red-300" : "text-gold/80",
            )}
          >
            {icon}
          </span>
        )}
        {children}
        <span
          aria-hidden
          className="absolute -bottom-px left-0 h-px w-full origin-left scale-x-0 bg-gold transition-transform duration-500 ease-[var(--ease-elegant)] group-focus-within/field:scale-x-100"
        />
      </div>
      <p
        id={`${id}-erro`}
        role={error ? "alert" : undefined}
        className={cn(
          "flex items-center gap-1.5 overflow-hidden text-xs text-red-300 transition-all duration-300",
          error ? "mt-2 max-h-8 opacity-100" : "max-h-0 opacity-0",
        )}
      >
        {error && (
          <>
            <AlertCircle className="h-3.5 w-3.5" aria-hidden />
            {error}
          </>
        )}
      </p>
    </div>
  );
}

export const inputClass =
  "w-full min-w-0 bg-transparent py-3.5 text-base text-cream placeholder:text-stone/80 outline-none focus-visible:outline-none [color-scheme:dark] appearance-none";
