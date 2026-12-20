"use client";
import { content } from "@/data/content";
import { X } from "lucide-react";
import dynamic from "next/dynamic";
import { forwardRef } from "react";

// Formulärkoden hämtas först när modalen öppnas första gången.
const ContactForm = dynamic(() => import("@/components/forms/ContactForm"), {
  ssr: false,
  loading: () => (
    <p className="py-12 text-center text-primary/60">Laddar formulär…</p>
  ),
});

interface Props {
  /** Rendera formuläret (sätts vid första öppning) */
  active: boolean;
}

/** Offertförfrågan i modal. Native <dialog>: fokusfälla och Esc ingår. */
const OfferDialog = forwardRef<HTMLDialogElement, Props>(({ active }, ref) => {
  const tel = `tel:${content.company.phone.replace(/[^+\d]/g, "")}`;
  return (
    <dialog
      ref={ref}
      id="offertmodal"
      aria-labelledby="offertmodal-rubrik"
      onClick={(e) => {
        if (e.target === e.currentTarget) e.currentTarget.close();
      }}
      className="offer-dialog m-auto max-h-[calc(100dvh-2rem)] w-[calc(100%-2rem)] max-w-2xl overflow-y-auto rounded-xl bg-background p-0 text-primary shadow-2xl backdrop:bg-black/50 backdrop:backdrop-blur-sm"
    >
      <div className="flex flex-col gap-6 p-5 sm:p-8">
        <div className="flex items-start justify-between gap-4">
          <div className="flex flex-col gap-2">
            <h2 id="offertmodal-rubrik" className="text-2xl md:text-3xl">
              Offertförfrågan
            </h2>
            <p className="text-primary/75">
              Berätta kort vad du behöver hjälp med. Normalt återkopplar vi
              redan nästa arbetsdag.
            </p>
            <p className="text-primary/75">
              Brådskande? Ring{" "}
              <a
                href={tel}
                className="whitespace-nowrap font-medium text-primary underline decoration-primary/30 underline-offset-4 hover:text-accent-ink"
              >
                {content.company.phone}
              </a>
            </p>
          </div>
          <form method="dialog">
            <button
              aria-label="Stäng"
              className="-mr-2 -mt-1 inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full hover:bg-primary/5"
            >
              <X aria-hidden size={24} />
            </button>
          </form>
        </div>
        {active && <ContactForm />}
      </div>
    </dialog>
  );
});

OfferDialog.displayName = "OfferDialog";

export default OfferDialog;
