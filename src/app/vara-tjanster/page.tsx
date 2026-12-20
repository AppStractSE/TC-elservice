import CtaBand from "@/components/sections/CtaBand";
import TrustSection from "@/components/sections/TrustSection";
import GallerySection from "@/components/sections/GallerySection";
import CenterSection from "@/components/sections/CenterSection";
import ServicesSection from "@/components/sections/ServicesSection";
import SubPageHeroSection from "@/components/sections/SubPageHeroSection";
import { rotBand } from "@/data/rot";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Våra tjänster",
  description:
    "Smarta och säkra el-lösningar anpassade för alla behov – från hem och företag till industri och offentliga miljöer.",
  openGraph: {
    title: "TC Elservice | Våra tjänster",
    description: "Våra tjänster",
    url: "/vara-tjanster",
    siteName: "TC Elservice",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "TC Elservice | Våra tjänster",
      },
    ],
    locale: "sv_SE",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    site: "@",
    title: "TC Elservice",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "TC Elservice - Våra tjänster",
      },
    ],
    description: "Våra tjänster",
  },
};

export default function Page() {
  return (
    <>
      <SubPageHeroSection
        title="Våra tjänster"
        text="Elektriker i Lindesberg"
        image="/hero-image002.webp"
      />
      <TrustSection />
      <ServicesSection />
      <GallerySection />
      <CenterSection {...rotBand} />
      <CtaBand />
    </>
  );
}
