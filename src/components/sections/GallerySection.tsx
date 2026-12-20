"use client";

import LazyImage from "@/components/images/LazyImage";
import { gallery, GalleryItem } from "@/data/gallery";
import { ChevronDown, ChevronLeft, ChevronRight, Expand, X } from "lucide-react";
import Image from "next/image";
import { useRef, useState } from "react";

const initialCount = 6;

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
  const swipe = useRef<{ x: number; y: number } | null>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const firstExtra = useRef<HTMLAnchorElement>(null);
  const [expanded, setExpanded] = useState(false);
  const [index, setIndex] = useState<number | null>(null);
  const items = gallery
    .filter((g) => (service ? g.service === service : g.featured))
    .slice(0, limit);

  const canExpand = !service && items.length > initialCount;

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
          id="jobb-bilder"
          data-collapsed={canExpand && !expanded}
          aria-label={`${title}, bildgalleri`}
          className="grid grid-cols-2 gap-x-3 gap-y-5 sm:gap-4 lg:grid-cols-3 lg:gap-6"
        >
          {items.map((g, i) => (
            <li key={g.src} data-extra={i >= initialCount}>
              <a
                ref={i === initialCount ? firstExtra : undefined}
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
                    sizes="(min-width: 1416px) 424px, (min-width: 1024px) 30vw, 46vw"
                    quality={100}
                    className="object-cover motion-safe:transition-transform motion-safe:duration-300 motion-safe:group-hover:scale-105"
                  />
                  <span className="absolute bottom-2 right-2 rounded-full bg-black/60 p-2 text-white">
                    <Expand size={16} aria-hidden />
                  </span>
                </div>
                <span className="text-sm text-primary/70 [overflow-wrap:anywhere] md:text-base">
                  {g.caption}
                </span>
              </a>
            </li>
          ))}
        </ul>
        {canExpand && (
          <button
            type="button"
            aria-controls="jobb-bilder"
            aria-expanded={expanded}
            className="gallery-toggle hidden min-h-12 items-center gap-2 self-center rounded-full bg-primary px-6 font-medium text-background transition-colors hover:bg-secondary"
            onClick={(event) => {
              const button = event.currentTarget;
              setExpanded(!expanded);
              requestAnimationFrame(() => {
                if (expanded) button.scrollIntoView({ block: "nearest" });
                else firstExtra.current?.focus();
              });
            }}
          >
            {expanded ? "Visa färre" : "Visa fler"}
            <ChevronDown
              size={18}
              aria-hidden
              className={expanded ? "rotate-180" : undefined}
            />
          </button>
        )}
        <dialog
          ref={dialog}
          aria-label={title}
          className="gallery-dialog on-dark m-auto max-h-none w-[min(100%,64rem)] max-w-none bg-transparent px-[var(--gutter)] text-white backdrop:bg-black/95"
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
              className={control + " gallery-close"}
              aria-label="Stäng bild"
              onClick={() => dialog.current?.close()}
            >
              <X aria-hidden />
            </button>
          </div>
          <div
            className="gallery-photo relative h-[min(49rem,100dvh_-_11rem_-_env(safe-area-inset-top)_-_env(safe-area-inset-bottom))] touch-pan-y touch-pinch-zoom"
            onTouchStart={(event) => {
              const point = event.touches[0];
              swipe.current =
                event.touches.length === 1
                  ? { x: point.clientX, y: point.clientY }
                  : null;
            }}
            onTouchCancel={() => {
              swipe.current = null;
            }}
            onTouchEnd={(event) => {
              const start = swipe.current;
              swipe.current = null;
              if (!start || event.touches.length) return;
              const point = event.changedTouches[0];
              const dx = point.clientX - start.x;
              if (
                Math.abs(dx) >= 45 &&
                Math.abs(dx) > Math.abs(point.clientY - start.y) * 1.5
              )
                step(dx < 0 ? 1 : -1);
            }}
          >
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
              className={control + " gallery-prev"}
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
              className={control + " gallery-next"}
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
