/**
 * Förtroendesignaler. ENDAST uppgifter som redan står på sajten
 * (startsidan, Om oss, kontaktsektionen, ROT-sidan). Lägg inte till
 * något här som kunden inte har bekräftat.
 */
export const trustPoints = [
  {
    icon: "shield",
    title: "Auktoriserad elektriker",
    text: "Auktorisation från Elsäkerhetsverket – säkra installationer enligt reglerna.",
  },
  {
    icon: "years",
    title: "I branschen sedan 2014",
    text: "Grundaren Ton har över 10 års erfarenhet som elektriker.",
  },
  {
    icon: "clock",
    title: "Svar nästa arbetsdag",
    text: "Normalt återkopplar vi på din förfrågan redan nästa arbetsdag.",
  },
  {
    icon: "rot",
    title: "ROT-avdrag",
    text: "30 % avdrag på arbetskostnaden för arbeten i hemmet.",
  },
] as const;

/**
 * Kundomdömen. Lämnas TOM tills kunden har levererat riktiga omdömen
 * (med kundens godkännande att publicera namn/ort). Sektionen döljs när
 * listan är tom.
 */
export const reviews: {
  quote: string;
  name: string;
  /** t.ex. "Lindesberg" eller "Laddbox, Örebro" */
  context?: string;
  /** Länk till källan, t.ex. Google- eller Reco-omdömet */
  source?: string;
}[] = [];
