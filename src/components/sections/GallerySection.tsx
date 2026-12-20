import LazyImage from "@/components/images/LazyImage";
import { gallery, GalleryItem } from "@/data/gallery";

interface Props {
  title?: string;
  text?: string;
  /** Visa bara foton för en tjänst; utan filter visas urvalet för startsidan */
  service?: GalleryItem["service"];
  /** Max antal bilder */
  limit?: number;
}

/**
 * Riktiga foton från kundens jobb. På mobil en rad som scrollas i sidled
 * (native scroll-snap, inget JS), på större skärmar ett rutnät.
 */
const GallerySection = ({
  title = "Från våra jobb",
  text,
  service,
  limit = 8,
}: Props) => {
  const items = gallery
    .filter((g) => (service ? g.service === service : g.featured))
    .slice(0, limit);

  if (items.length < 3) return null;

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
          tabIndex={0}
          aria-label={`${title}, bildgalleri`}
          className="-mx-[var(--gutter)] flex snap-x snap-mandatory scroll-px-[var(--gutter)] gap-4 overflow-x-auto px-[var(--gutter)] pb-2 [scrollbar-width:thin] sm:mx-0 sm:grid sm:snap-none sm:grid-cols-2 sm:overflow-visible sm:px-0 sm:pb-0 lg:grid-cols-4 lg:gap-6"
        >
          {items.map((g) => (
            <li key={g.src} className="w-[72%] shrink-0 snap-start sm:w-auto">
              <figure className="flex flex-col gap-3">
                <div className="relative aspect-[4/3] overflow-hidden rounded-lg bg-primary/5">
                  <LazyImage
                    src={g.src}
                    alt={g.caption}
                    fill
                    sizes="(min-width: 1024px) 310px, (min-width: 640px) 46vw, 72vw"
                    quality={60}
                    className="object-cover"
                  />
                </div>
                <figcaption className="text-sm text-primary/70 md:text-base">
                  {g.caption}
                </figcaption>
              </figure>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};

export default GallerySection;
