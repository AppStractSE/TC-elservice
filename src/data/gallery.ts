/**
 * Foton från kundens egna jobb (låg redan i /public). Bildtexterna
 * beskriver bara det som syns i bilden: inga kundnamn, orter eller
 * resultat. Stäm av med kunden innan lansering.
 */
export type GalleryItem = {
  src: string;
  caption: string;
  service: "belysning" | "elinstallation";
  /** Med i urvalet på startsidan */
  featured?: boolean;
};

export const gallery: GalleryItem[] = [
  {
    src: "/vitrinskap.png",
    caption: "Belysning i vitrinskåp",
    service: "belysning",
    featured: true,
  },
  {
    src: "/projekt/uteplats-belysning-i-golv.png",
    caption: "Infälld belysning i trall",
    service: "belysning",
    featured: true,
  },
  {
    src: "/projekt/badrum-spegel-backlight.png",
    caption: "Spegel med bakgrundsbelysning",
    service: "belysning",
    featured: true,
  },
  {
    src: "/projekt/plejd.png",
    caption: "Plejd-dosa för smart styrning",
    service: "belysning",
    featured: true,
  },
  {
    src: "/temperaturreglage.png",
    caption: "Strömbrytare och termostat",
    service: "elinstallation",
    featured: true,
  },
  {
    src: "/projekt/utomhusbelysning.png",
    caption: "Fasadbelysning",
    service: "belysning",
    featured: true,
  },
  {
    src: "/projekt/badrum-uttag.png",
    caption: "Uttag och brytare i badrum",
    service: "elinstallation",
    featured: true,
  },
  {
    src: "/ramsbergs-handel.png",
    caption: "Markspotlights vid skylt",
    service: "belysning",
    featured: true,
  },
  {
    src: "/kok-med-vitrinskap.png",
    caption: "Kök med belysta vitrinskåp",
    service: "belysning",
  },
  {
    src: "/projekt/badrum-spotlights.png",
    caption: "Spotlights i badrum",
    service: "belysning",
  },
  {
    src: "/vagguttag-exxact.png",
    caption: "Dosor och kabeldragning inför nya uttag",
    service: "elinstallation",
  },
  {
    src: "/koksrenovering.png",
    caption: "El i kök under renovering",
    service: "elinstallation",
  },
  {
    src: "/projekt/foretag-kok.png",
    caption: "Kök i företagslokal",
    service: "elinstallation",
  },
  {
    src: "/vagguttag-klocka.png",
    caption: "Vägguttag",
    service: "elinstallation",
  },
];
