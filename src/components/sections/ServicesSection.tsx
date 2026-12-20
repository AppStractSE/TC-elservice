import { content } from "@/data/content";
import { ArrowRight } from "lucide-react";
import LazyImage from "@/components/images/LazyImage";
import Link from "next/link";
import { twMerge } from "tailwind-merge";

interface Props {
  className?: string;
}

const ServicesSection = ({ className }: Props) => {
  return (
    <section
      aria-labelledby="tjanster-rubrik"
      className={twMerge("section", className)}
    >
      <div className="max-page-width flex flex-col gap-12 md:gap-16">
        <div className="flex max-w-3xl flex-col gap-5">
          <h2 id="tjanster-rubrik" className="h-section">
            Allt för ström & ljus
          </h2>
          <p className="lead max-w-prose text-primary/80">
            Smarta och säkra el-lösningar anpassade för alla behov – från hem
            och företag till industri och offentliga miljöer. Med vår expertis
            får du trygg och effektiv elservice, oavsett projektets storlek.
          </p>
        </div>
        <ul className="grid grid-cols-1 gap-x-6 gap-y-8 sm:grid-cols-2 sm:gap-y-12 lg:grid-cols-3 lg:gap-x-8">
          {content.services.map((service) => (
            <li key={service.id}>
              <Link
                href={`/vara-tjanster/${service.id}`}
                className="group flex h-full flex-row items-start gap-4 rounded-lg sm:flex-col sm:items-stretch sm:gap-5"
              >
                <div className="relative aspect-square w-28 shrink-0 overflow-hidden rounded-md bg-primary/5 sm:aspect-[3/2] sm:w-auto sm:rounded-lg">
                  <LazyImage
                    fill
                    src={service.image}
                    alt=""
                    sizes="(min-width: 1024px) 420px, (min-width: 640px) 46vw, 112px"
                    quality={60}
                    className="object-cover transition-transform duration-700 ease-out motion-safe:group-hover:scale-[1.04]"
                  />
                </div>
                <div className="flex flex-1 flex-col gap-1.5 self-stretch sm:gap-2">
                  <h3 className="text-base sm:text-lg md:text-xl">{service.title}</h3>
                  <p className="text-sm text-primary/75 sm:text-base">
                    {service.description}
                  </p>
                  <span className="mt-auto inline-flex items-center gap-2 pt-1 text-sm font-medium sm:pt-2 sm:text-base underline decoration-primary/30 underline-offset-[6px] transition-colors group-hover:text-accent-ink group-hover:decoration-accent-ink">
                    Läs mer
                    <ArrowRight
                      aria-hidden
                      size={18}
                      className="transition-transform duration-200 motion-safe:group-hover:translate-x-1"
                    />
                  </span>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};

export default ServicesSection;
