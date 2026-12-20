import { googleReviews } from "@/data/googleReviews";
import { ArrowUpRight, Star } from "lucide-react";

const month = new Intl.DateTimeFormat("sv-SE", {
  month: "long",
  year: "numeric",
  timeZone: "UTC",
});

export default function ReviewsSection() {
  const { items } = googleReviews;
  return (
    <section
      aria-labelledby="omdomen"
      className="on-dark bg-[#0d2a30] py-12 text-background md:py-16"
    >
      <div className="max-page-width">
        <h2 id="omdomen" className="h-section">
          Vad säger våra kunder?
        </h2>
        <ul className="relative -mx-[var(--gutter)] mt-6 flex snap-x snap-mandatory scroll-px-[var(--gutter)] gap-4 overflow-x-auto px-[var(--gutter)] py-2 [scrollbar-width:thin] [&:has(:focus-visible)_li:not(:focus-within)]:snap-align-none md:mx-0 md:mt-9 md:grid md:grid-cols-3 md:gap-5 md:overflow-visible md:px-0 lg:gap-8">
          {items.map(({ name, rating, source, quote, month: published }) => (
            <li key={source} className="w-[88%] shrink-0 snap-start md:w-auto">
              <a
                href={source}
                className="group flex h-full flex-col gap-5 rounded-lg border border-white/15 bg-white/5 p-6 transition-colors hover:border-accent/70 hover:bg-white/10 lg:p-8"
              >
                <span className="flex gap-1 text-accent">
                  <span className="sr-only">{rating} av 5 stjärnor</span>
                  {Array.from({ length: rating }, (_, i) => (
                    <Star aria-hidden key={i} size={16} fill="currentColor" />
                  ))}
                </span>
                <blockquote
                  cite={source}
                  className="text-base leading-relaxed lg:text-lg"
                >
                  ”{quote}”
                </blockquote>
                <div className="mt-auto flex items-center gap-3 border-t border-white/10 pt-5">
                  <span
                    aria-hidden
                    className="grid size-10 shrink-0 place-items-center rounded-full bg-accent/15 text-sm font-medium text-accent"
                  >
                    {name
                      .split(" ")
                      .map((part) => part[0])
                      .join("")}
                  </span>
                  <div className="min-w-0">
                    <p className="font-medium leading-tight">{name}</p>
                    <p className="text-sm text-white/70">
                      Google ·{" "}
                      <time dateTime={published}>
                        {month.format(new Date(published))}
                      </time>
                    </p>
                  </div>
                  <ArrowUpRight
                    aria-hidden
                    size={18}
                    className="ml-auto shrink-0 text-white/60 transition-colors group-hover:text-accent"
                  />
                </div>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
