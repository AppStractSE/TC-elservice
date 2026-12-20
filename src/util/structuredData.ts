import { content } from "@/data/content";
import { socials } from "@/data/socials";

const site = "https://tc-elservice.se";

/**
 * LocalBusiness/Electrician enligt schema.org. Endast uppgifter som redan
 * står på sajten (namn, adress, telefon, e-post, orter, tjänster).
 */
export const electricianJsonLd = {
  "@context": "https://schema.org",
  "@type": "Electrician",
  "@id": `${site}/#foretag`,
  name: content.company.name,
  legalName: "TC Elservice AB",
  url: site,
  logo: `${site}/logo.png`,
  image: `${site}/tc-elservice-vindkraft.webp`,
  email: content.company.email,
  telephone: content.company.phone.replace(/[^+\d]/g, ""),
  address: {
    "@type": "PostalAddress",
    streetAddress: "Menuettvägen 2",
    postalCode: "711 35",
    addressLocality: "Lindesberg",
    addressCountry: "SE",
  },
  areaServed: [
    { "@type": "City", name: "Lindesberg" },
    { "@type": "City", name: "Örebro" },
  ],
  founder: { "@type": "Person", name: 'Kiattisak "Ton" Chokla' },
  sameAs: socials.map((s) => s.href),
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "Våra tjänster",
    itemListElement: content.services.map((s) => ({
      "@type": "Offer",
      itemOffered: {
        "@type": "Service",
        name: s.title,
        description: s.description,
        url: `${site}/vara-tjanster/${s.id}`,
      },
    })),
  },
};
