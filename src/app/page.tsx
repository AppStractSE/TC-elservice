import CenterSection from "@/components/sections/CenterSection";
import ContactSection from "@/components/sections/ContactSection";
import HeroSection from "@/components/sections/HeroSection";
import ServicesSection from "@/components/sections/ServicesSection";
import TwoPaneSection from "@/components/sections/TwoPaneSection";
import TrustSection from "@/components/sections/TrustSection";
import ReviewsSection from "@/components/sections/ReviewsSection";
import GallerySection from "@/components/sections/GallerySection";
import { rotBand } from "@/data/rot";

export default function Home() {
  return (
    <>
      <HeroSection />
      <TrustSection />
      <ServicesSection />
      <TwoPaneSection
        rtl
        button={{
          href: "/om-oss",
          text: "Läs mer om oss",
        }}
        image="/ton-elskap.png"
        imageAlt="Ton från TC Elservice arbetar vid ett elskåp med en bärbar dator"
        title="Vilka är vi?"
        text={`Vi är ett litet företag med stora ambitioner, grundat 2024 av Kiattisak "Ton" Chokla – en auktoriserad elektriker med över 10 års erfarenhet. Från Lindesberg levererar vi smarta och säkra el- och automationslösningar för hem och företag. Service är vår styrka, men vi fixar allt från nybyggnation till ROT-projekt.\n\nVarmt välkomna till TC Elservice!`}
      />
      <GallerySection />
      <TwoPaneSection
        button={{
          href: "/vara-tjanster/belysning",
          text: "Skaffa dig ett smart hem",
        }}
        image="/plejd-app.png"
        title="Drömmer du om ett smart hem?"
        text={`Vi installerar smarta el- och styrsystem som sparar tid, pengar och energi, oavsett projektets storlek. Med våra lösningar får du ökad säkerhet, lägre energikostnader och en vardag som blir både smartare och enklare.`}
      />
      <CenterSection {...rotBand} />
      <TwoPaneSection
        rtl
        button={{
          href: "/vara-tjanster/laddbox",
          text: "Läs mer om laddbox",
        }}
        image="/image002.webp"
        title="Nyfiken på laddbox?"
        text={`Planera och övervaka din laddning för att alltid ha tillräckligt med ström när du behöver det. Den hjälper också till att minimera din elräkning genom att ladda när elpriset är lägst.\n\nEn installation av en elbilsladdare är enkel och snabb. Du kan ansluta laddboxen till din elmätare och ställa in ditt laddningsschema med hjälp av den intuitiva appen.`}
      />
      <ReviewsSection />
      <ContactSection />
    </>
  );
}
