"use client";

import LazyImage from "@/components/images/LazyImage";
import { gallery, GalleryItem } from "@/data/gallery";
import { ChevronLeft, ChevronRight, Expand, X } from "lucide-react";
import Image from "next/image";
import { useRef, useState } from "react";

interface Props {
  title?: string;
  text?: string;
  /** Visa bara foton för en tjänst; utan filter visas urvalet för startsidan */
  service?: GalleryItem["service"];
  /** Max antal bilder */
  limit?: number;
}

const GallerySection = ({
  title = "Från våra jobb",
  text,
  service,
  limit = 8,
}: Props) => {
  const dialog = useRef<HTMLDialogElement>(null);
  const [index, setIndex] = useState<number | null>(null);
  const items = gallery
    .filter((g) => (service ? g.service === service : g.featured))
    .slice(0, limit);

  if (items.length < 3) return null;

  const current = index === null ? null : items[index];
  const step = (direction: number) =>
    setIndex((i) =>
      i === null ? null : (i + direction + items.length) % items.length,
    );
  const control =
    "inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-white/10 transition-colors hover:bg-white/25";

  return (
    <section aria-labelledby="fran-vara-jobb" className="section">
      <div className="max-page-width flex flex-col gap-8 md:gap-12">
        <div className="flex max-w-3xl flex-col gap-4">
          <h2 id="fran-vara-jobb" className="h-section">
            {title}
          </h2>
          {text && <p className="lead text-primary/75">{text}</p>}
        </div>
        <ul
          aria-label={`${title}, bildgalleri`}
          className="-mx-[var(--gutter)] flex snap-x snap-mandatory scroll-px-[var(--gutter)] gap-4 overflow-x-auto px-[var(--gutter)] pb-2 [scrollbar-width:thin] sm:mx-0 sm:grid sm:snap-none sm:grid-cols-2 sm:overflow-visible sm:px-0 sm:pb-0 lg:grid-cols-3 lg:gap-6"
        >
          {items.map((g, i) => (
            <li key={g.src} className="w-[72%] shrink-0 snap-start sm:w-auto">
              <a
                href={g.src}
                aria-label={`Förstora bild: ${g.caption}`}
                className="group flex cursor-zoom-in flex-col gap-3 rounded-lg focus-visible:outline-offset-[-2px]"
                onClick={(event) => {
                  if (
                    event.ctrlKey ||
                    event.metaKey ||
                    event.shiftKey ||
                    event.altKey ||
                    !dialog.current?.showModal
                  )
                    return;
                  event.preventDefault();
                  setIndex(i);
                  dialog.current.showModal();
                }}
              >
                <div className="relative aspect-[4/3] overflow-hidden rounded-lg bg-primary/5">
                  <LazyImage
                    src={g.src}
                    alt=""
                    fill
                    sizes="(min-width: 1416px) 424px, (min-width: 1024px) 30vw, (min-width: 640px) 46vw, 72vw"
                    quality={100}
                    className="object-cover motion-safe:transition-transform motion-safe:duration-300 motion-safe:group-hover:scale-105"
                  />
                  <span className="absolute bottom-2 right-2 rounded-full bg-black/60 p-2 text-white">
                    <Expand size={16} aria-hidden />
                  </span>
                </div>
                <span className="text-sm text-primary/70 md:text-base">
                  {g.caption}
                </span>
              </a>
            </li>
          ))}
        </ul>
        <dialog
          ref={dialog}
          aria-label={title}
          className="on-dark m-auto max-h-none w-[min(100%,64rem)] max-w-none bg-transparent px-[var(--gutter)] text-white backdrop:bg-black/95"
          onClose={() => setIndex(null)}
          onClick={(event) => {
            if (event.target === event.currentTarget)
              event.currentTarget.close();
          }}
          onKeyDown={(event) => {
            if (event.key === "ArrowLeft") step(-1);
            if (event.key === "ArrowRight") step(1);
          }}
        >
          <div className="flex items-center justify-between py-2">
            <span className="text-sm tabular-nums">
              {(index ?? 0) + 1} / {items.length}
            </span>
            <button
              type="button"
              className={control}
              aria-label="Stäng bild"
              onClick={() => dialog.current?.close()}
            >
              <X aria-hidden />
            </button>
          </div>
          <div className="relative h-[min(49rem,100dvh_-_11rem_-_env(safe-area-inset-top)_-_env(safe-area-inset-bottom))]">
            {current && (
              <Image
                key={current.src}
                src={current.src}
                alt={current.caption}
                fill
                unoptimized
                loading="eager"
                className="object-scale-down"
              />
            )}
          </div>
          <div className="flex items-center justify-between gap-3 py-3">
            <button
              type="button"
              className={control}
              aria-label="Föregående bild"
              onClick={() => step(-1)}
            >
              <ChevronLeft aria-hidden />
            </button>
            <p aria-live="polite" className="text-center text-sm md:text-base">
              {current?.caption}
            </p>
            <button
              type="button"
              className={control}
              aria-label="Nästa bild"
              onClick={() => step(1)}
            >
              <ChevronRight aria-hidden />
            </button>
          </div>
        </dialog>
      </div>
    </section>
  );
};

export default GallerySection;
