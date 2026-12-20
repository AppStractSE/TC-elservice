import Button from "@/components/buttons/Button";
import { content } from "@/data/content";
import { Phone } from "lucide-react";

/** Avslutande uppmaning på undersidorna, direkt före sidfoten. */
const CtaBand = ({ serviceId }: { serviceId?: string }) => {
  const tel = `tel:${content.company.phone.replace(/[^+\d]/g, "")}`;
  return (
    <section aria-labelledby="cta-rubrik" className="bg-primary/[0.035]">
      <div className="max-page-width flex flex-col gap-8 py-14 md:flex-row md:items-center md:justify-between md:py-16">
        <div className="flex max-w-2xl flex-col gap-3">
          <h2 id="cta-rubrik" className="h-section">
            Vill du få en offert?
          </h2>
          <p className="text-primary/75">
            Berätta kort vad du behöver hjälp med. Normalt återkopplar vi redan
            nästa arbetsdag.
          </p>
        </div>
        <div className="flex flex-col gap-3 min-[420px]:flex-row min-[420px]:items-center md:shrink-0">
          <Button
            href={
              serviceId ? "/offertforfragan?s=" + serviceId : "/offertforfragan"
            }
            text="Begär offert"
            className="w-full min-[420px]:w-fit"
          />
          <a
            href={tel}
            className="inline-flex min-h-12 w-full items-center justify-center gap-2 whitespace-nowrap rounded-full border border-primary/20 px-6 font-medium transition-colors hover:border-primary/40 hover:bg-primary/5 min-[420px]:w-fit"
          >
            <Phone aria-hidden size={18} />
            {content.company.phone}
          </a>
        </div>
      </div>
    </section>
  );
};

export default CtaBand;
