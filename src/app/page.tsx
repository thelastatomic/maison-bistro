import { DemoBanner } from "@/components/layout/DemoBanner";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Hero } from "@/components/sections/Hero";
import { Marquee } from "@/components/sections/Marquee";
import { About } from "@/components/sections/About";
import { MenuSection } from "@/components/sections/MenuSection";
import { Experience } from "@/components/sections/Experience";
import { Reservation } from "@/components/sections/Reservation";
import { Contact } from "@/components/sections/Contact";

export default function HomePage() {
  return (
    <>
      <DemoBanner />
      <Header />
      <main id="conteudo">
        <Hero />
        <Marquee />
        <About />
        <MenuSection />
        <Experience />
        <Reservation />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
