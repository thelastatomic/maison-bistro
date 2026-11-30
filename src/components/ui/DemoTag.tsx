import { cn } from "@/lib/utils";

/** Etiqueta discreta que identifica dados fictícios. */
export function DemoTag({ className, children = "Fictício" }: { className?: string; children?: string }) {
  return (
    <span
      className={cn(
        "inline-flex items-center border border-current/30 px-1.5 py-0.5 font-sans text-[0.55rem] font-semibold uppercase tracking-[0.2em] opacity-70",
        className,
      )}
    >
      {children}
    </span>
  );
}
