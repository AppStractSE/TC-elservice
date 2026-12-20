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
  active: boolean | null;
  onClose: () => void;
  service?: string;
}

/** Offertförfrågan i modal. Native <dialog>: fokusfälla och Esc ingår. */
const OfferDialog = forwardRef<HTMLDialogElement, Props>(
  ({ active, onClose, service }, ref) => {
    const tel = `tel:${content.company.phone.replace(/[^+\d]/g, "")}`;
    return (
      <dialog
        ref={ref}
        onClose={onClose}
        id="offertmodal"
        aria-labelledby="offertmodal-rubrik"
        onClick={(e) => {
          if (e.target === e.currentTarget) e.currentTarget.close();
        }}
        className="offer-dialog m-auto max-h-[calc(100dvh_-_2rem_-_env(safe-area-inset-top)_-_env(safe-area-inset-bottom))] w-[calc(100%-1rem)] max-w-2xl scroll-pt-20 overflow-y-auto overscroll-contain rounded-xl bg-background p-0 text-primary shadow-2xl backdrop:bg-black/50 backdrop:backdrop-blur-sm sm:w-[calc(100%-2rem)]"
      >
        <div className="sticky top-0 z-10 flex min-h-16 items-center justify-between gap-2 border-b border-primary/10 bg-background px-4 sm:px-6">
          <h2 id="offertmodal-rubrik" className="text-xl sm:text-2xl">
            Offertförfrågan
          </h2>
          <form method="dialog">
            <button
              aria-label="Stäng"
              className="-mr-2 inline-flex h-11 w-11 items-center justify-center rounded-full hover:bg-primary/5"
            >
              <X aria-hidden size={22} />
            </button>
          </form>
        </div>
        <div className="flex flex-col gap-4 px-4 pb-5 pt-4 sm:px-6">
          <div className="text-sm leading-relaxed text-primary/75">
            <p>
              Berätta kort vad du behöver hjälp med. Normalt återkopplar vi
              redan nästa arbetsdag.
            </p>
            <p>
              Brådskande? Ring{" "}
              <a
                href={tel}
                className="whitespace-nowrap font-medium text-primary underline underline-offset-4 hover:text-accent-ink"
              >
                {content.company.phone}
              </a>
            </p>
          </div>
          {active !== null && (
            <ContactForm key={service} service={service} modalOpen={active} />
          )}
        </div>
      </dialog>
    );
  },
);

OfferDialog.displayName = "OfferDialog";

export default OfferDialog;
