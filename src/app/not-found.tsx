import type { Metadata } from "next";
import { ButtonLink } from "@/components/ui/Button";
import { Logo } from "@/components/ui/Logo";

export const metadata: Metadata = {
  title: "Página não encontrada",
};

export default function NotFound() {
  return (
    <main className="grain flex min-h-screen flex-col items-center justify-center bg-ink px-6 text-center">
      <Logo />
      <p className="eyebrow mt-16 text-gold">Erro 404</p>
      <h1 className="mt-6 font-serif text-5xl font-light text-cream sm:text-7xl">
        Esta mesa <em className="text-gold-light italic">não existe.</em>
      </h1>
      <p className="mt-6 max-w-md text-mist">A página que você procura não foi encontrada ou mudou de lugar.</p>
      <ButtonLink href="/" size="lg" className="mt-10">
        Voltar ao início
      </ButtonLink>
    </main>
  );
}
