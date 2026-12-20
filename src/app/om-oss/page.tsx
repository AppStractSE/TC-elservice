import CtaBand from "@/components/sections/CtaBand";
import ServicesSection from "@/components/sections/ServicesSection";
import SubPageHeroSection from "@/components/sections/SubPageHeroSection";
import TwoPaneSection from "@/components/sections/TwoPaneSection";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Om oss",
  description:
    "Välkommen till TC Elservice – din lokala expert på el och automation i Lindesberg.",
  openGraph: {
    title: "TC Elservice | Om oss",
    description:
      "Välkommen till TC Elservice – din lokala expert på el och automation i Lindesberg.",
    url: "/om-oss",
    siteName: "TC Elservice",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "TC Elservice | Om oss",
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
        alt: "TC Elservice - Om oss",
      },
    ],
    description:
      "Välkommen till TC Elservice – din lokala expert på el och automation i Lindesberg.",
  },
};

/** Fakta som redan står i texterna på sidan. */
const facts = [
  { label: "Grundat", value: "Mars 2024" },
  { label: "Grundare", value: 'Kiattisak "Ton" Chokla' },
  { label: "I elbranschen sedan", value: "2014" },
  { label: "Auktorisation", value: "Elsäkerhetsverket" },
  { label: "Utgår från", value: "Lindesberg" },
];

export default function Page() {
  return (
    <>
      <SubPageHeroSection
        title="Om oss"
        text="Allt du förväntar dig"
        image="/hero-image004.webp"
        imagePosition="max-sm:object-[7%_center]"
      />
      <section className="section">
        <div className="max-page-width grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="flex flex-col gap-6 md:gap-8 lg:col-span-7">
            <h2 className="h-section max-w-3xl">Din elpartner i Lindesberg</h2>
            <p className="lead max-w-prose whitespace-pre-line text-primary/80">
              {`Välkommen till TC Elservice AB – din lokala specialist på el och automation i Lindesberg! Vi är ett ungt företag, grundat i mars 2024 av Kiattisak "Ton" Chokla, som med över tio års erfarenhet i branschen brinner för att leverera smarta och hållbara lösningar.\n\nVårt mål är att förenkla din vardag, oavsett om det handlar om ett mindre servicejobb eller ett större projekt. Ton startade företaget med en tydlig tanke: att kombinera hög kvalitet med personlig service. Vi är stolta över att vara en del av Lindesberg och ser fram emot att hjälpa dig med allt inom el!`}
            </p>
          </div>
          <dl className="grid grid-cols-2 gap-x-6 self-start border-t border-primary/10 text-base lg:col-span-4 lg:col-start-9 lg:grid-cols-1">
            {facts.map((f) => (
              <div
                key={f.label}
                className="flex flex-col gap-1 border-b border-primary/10 py-4"
              >
                <dt className="text-sm text-primary/60">{f.label}</dt>
                <dd className="font-medium">{f.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>
      <TwoPaneSection
        rtl
        image="/tc-elservice-vindkraft.webp"
        imageAlt="TC Elservice firmabil vid vindkraftverk i skogen"
        title="Vår historia"
        text={`TC Elservice AB föddes ur en idé om att erbjuda pålitliga och kundanpassade elinstallationer. Ton, vår grundare, har varit i elbranschen sedan 2014 – och med hans energi har han byggt upp en stabil grund av kunskap.\n\nVi har som ambition i Lindesberg att växa och bli det självklara valet för el och automation i regionen.`}
      />
      <TwoPaneSection
        image="/vagguttag-exxact.png"
        imageAlt="Nya dosor och kabeldragning inför uttag, med verktyg och material"
        title="Våra värderingar"
        text={`Kunden är alltid vår prioritet. Med auktorisation från Elsäkerhetsverket garanterar vi installationer som är både säkra och enligt reglerna. Vi satsar på raka besked, miljövänliga lösningar och resultat du kan lita på. Från Lindesberg når vi ut till närområdet, redo för både små fixar och större utmaningar.`}
      />
      <ServicesSection />
      <CtaBand />
    </>
  );
}
