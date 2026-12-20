import ContactForm from "@/components/forms/ContactForm";
import { content } from "@/data/content";
import { Mail, Phone } from "lucide-react";

const ContactSection = ({ service }: { service?: string }) => {
  const tel = `tel:${content.company.phone.replace(/[^+\d]/g, "")}`;
  return (
    <section className="section bg-primary/[0.035] !pt-[var(--section-y)]">
      <div className="max-page-width grid grid-cols-1 gap-12 lg:grid-cols-12 lg:grid-rows-[auto_1fr] lg:gap-x-16 lg:gap-y-8 xl:gap-x-20">
        <div className="flex flex-col gap-6 lg:col-span-6 lg:row-start-1">
          <h2 className="h-section">Vill du få en offert?</h2>
          <p className="max-w-prose whitespace-pre-line text-primary/80">
            {`Vad roligt att du är intresserad av våra tjänster! Fyll i formuläret med dina uppgifter och en kort beskrivning av vad du behöver hjälp med. Vi går igenom din förfrågan så snart som möjligt och återkommer med en offert.\n\nNormalt återkopplar vi redan nästa arbetsdag. Vi ser fram emot att hjälpa dig!`}
          </p>
        </div>
        {/* Formuläret före kontaktuppgifterna i DOM: på mobil kommer man direkt till fälten */}
        <div className="w-full max-w-xl lg:col-span-5 lg:col-start-8 lg:row-span-2 lg:row-start-1">
          {/* Kvitton för formulär-POST utan JavaScript (visas via :target) */}
          <div
            id="skickat"
            role="status"
            className="mb-8 hidden scroll-mt-32 border-t-2 border-accent pt-6 target:block"
          >
            <h2 className="text-2xl">Meddelande skickat!</h2>
            <p className="mt-2 text-primary/80">
              Tack! Vi återkopplar så fort vi kan.
            </p>
          </div>
          <div
            id="fel"
            role="alert"
            className="mb-6 hidden scroll-mt-32 rounded-lg bg-red-50 p-6 text-red-800 target:block"
          >
            Något gick fel och meddelandet skickades inte. Kontrollera fälten
            och försök igen, eller ring oss på{" "}
            <a className="underline" href={tel}>
              {content.company.phone}
            </a>
            .
          </div>
          <ContactForm key={service} service={service} />
        </div>
        <div className="flex flex-col gap-1 lg:col-span-6 lg:row-start-2">
          <p className="eyebrow mb-1 text-primary/70">
            {content.contactSection.contact}
          </p>
          <a
            href={tel}
            className="inline-flex min-h-11 w-fit items-center gap-3 text-lg font-medium hover:text-accent-ink"
          >
            <Phone aria-hidden size={20} />
            {content.company.phone}
          </a>
          <a
            href={`mailto:${content.company.email}`}
            className="inline-flex min-h-11 w-fit items-center gap-3 text-lg font-medium hover:text-accent-ink"
          >
            <Mail aria-hidden size={20} />
            {content.company.email}
          </a>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
