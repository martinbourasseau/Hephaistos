import { Hero } from "@/components/hero/Hero";
import { Expertises } from "@/components/sections/Expertises";
import { Atelier } from "@/components/sections/Atelier";
import { Contact, Ecosysteme, Methode, Realisations, Sommaire } from "@/components/sections/Salles";
import { JsonLd } from "@/components/JsonLd";

export default function Home() {
  return (
    <>
      <Hero />
      <Sommaire />
      <Expertises />
      <Atelier />
      <Realisations />
      <Methode />
      <Ecosysteme />
      <Contact />
      <JsonLd />
    </>
  );
}
