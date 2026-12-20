import { reviews } from "@/data/trust";

/**
 * Kundomdömen. Renderar ingenting förrän riktiga omdömen finns i
 * src/data/trust.ts – vi visar aldrig påhittade omdömen.
 */
const ReviewsSection = () => {
  if (reviews.length === 0) return null;

  return (
    <section aria-labelledby="omdomen" className="section">
      <div className="max-page-width flex flex-col gap-10 md:gap-14">
        <h2 id="omdomen" className="h-section">
          Vad våra kunder säger
        </h2>
        <ul className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3 lg:gap-8">
          {reviews.slice(0, 3).map((r) => (
            <li key={r.name + r.quote.slice(0, 12)} className="h-full">
              <figure className="flex h-full flex-col gap-5 border-t-2 border-accent pt-6">
                <blockquote className="text-lg leading-relaxed">
                  <p>”{r.quote}”</p>
                </blockquote>
                <figcaption className="mt-auto text-sm text-primary/70 md:text-base">
                  <span className="font-medium text-primary">{r.name}</span>
                  {r.context && <> · {r.context}</>}
                  {r.source && (
                    <>
                      {" "}
                      ·{" "}
                      <a
                        href={r.source}
                        className="underline underline-offset-4 hover:text-accent-ink"
                        rel="noopener"
                      >
                        Källa
                      </a>
                    </>
                  )}
                </figcaption>
              </figure>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};

export default ReviewsSection;
