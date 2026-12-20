import { content } from "@/data/content";
import ContactSection from "@/components/sections/ContactSection";
import SubPageHeroSection from "@/components/sections/SubPageHeroSection";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Offertförfrågan",
  description: "Få en offert redan idag hos TC Elservice",
  openGraph: {
    title: "TC Elservice | Offertförfrågan",
    description: "Få en offert redan idag hos TC Elservice",
    url: "/offertforfragan",
    siteName: "TC Elservice",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "TC Elservice | Offertförfrågan",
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
        alt: "TC Elservice - Offertförfrågan",
      },
    ],
    description: "Få en offert redan idag hos TC Elservice",
  },
};

export default async function Page({
  searchParams,
}: {
  searchParams: Promise<{ s?: string | string[] }>;
}) {
  const { s } = await searchParams;
  const service = content.services.find((item) => item.id === s);
  return (
    <>
      <SubPageHeroSection
        title="Offertförfrågan"
        text="Få en offert redan idag"
        image="/hero-image003.webp"
        className="min-h-[17rem] md:min-h-[22rem]"
      />
      <ContactSection service={service?.title} />
    </>
  );
}
