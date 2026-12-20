import RotavdragSection from "@/components/sections/RotavdragSection";
import SubPageHeroSection from "@/components/sections/SubPageHeroSection";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Rotavdrag",
  description:
    "Med ROT-avdraget kan du få upp till 50 000 kronor i skattereduktion per person och år. Räkna ut ditt ROT-avdrag här.",
  openGraph: {
    title: "TC Elservice | Rotavdrag",
    description: "Välkommen till TC Elservice",
    url: "/rotavdrag",
    siteName: "TC Elservice",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "TC Elservice | Rotavdrag",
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
        alt: "TC Elservice - Rotavdrag",
      },
    ],
    description: "Välkommen till TC Elservice",
  },
};

type Query = Record<string, string | string[] | undefined>;

function readAmount(
  input: Query[string],
  min: number,
  max: number,
  fallback: number,
) {
  if (typeof input !== "string" || !/^\d+$/.test(input)) return fallback;
  const amount = Number(input);
  return amount >= min && amount <= max && amount % 100 === 0
    ? amount
    : fallback;
}

export default async function Page({
  searchParams,
}: {
  searchParams: Promise<Query>;
}) {
  const { personer, arbete, material } = await searchParams;
  const initial = {
    persons: personer === "2" ? 2 : 1,
    work: readAmount(arbete, 1000, 500000, 100000),
    material: readAmount(material, 0, 500000, 50000),
  };
  return (
    <>
      <SubPageHeroSection
        title="ROT-avdrag"
        text="Räkna ut ROT-avdrag här"
        image="/hero-image005.webp"
      />
      <RotavdragSection initial={initial} />
    </>
  );
}
