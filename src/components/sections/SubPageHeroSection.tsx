import Image from "next/image";
import Link, { LinkProps } from "next/link";
import Button from "@/components/buttons/Button";
import { twMerge } from "tailwind-merge";
import { keepTogether } from "@/util/typo";

interface Props {
  /** Liten överrubrik */
  title: string;
  /** Sidans huvudrubrik (h1) */
  text?: string;
  /** Valfri ingress under rubriken */
  lead?: string;
  image?: string;
  imagePosition?: string;
  /** Gör överrubriken till en länk (t.ex. tillbaka till översikten) */
  titleHref?: string;
  /** Valfri knapp under ingressen (ljus variant) */
  cta?: { href: LinkProps["href"]; text: string };
  /** "light": ljus texthero utan bild (headern visas solid) */
  variant?: "image" | "light";
  className?: string;
}

const SubPageHeroSection = ({
  title,
  text,
  lead,
  image,
  imagePosition,
  variant = "image",
  titleHref,
  cta,
  className,
}: Props) => {
  if (variant === "light") {
    return (
      <section
        className={twMerge(
          "section pb-14 pt-[calc(var(--header-h)+env(safe-area-inset-top)+3rem)] md:pb-20 md:pt-[calc(var(--header-h)+env(safe-area-inset-top)+5rem)]",
          className,
        )}
      >
        <div className="max-page-width flex flex-col gap-4 md:gap-5">
          <p className="rise eyebrow max-w-2xl text-accent-ink">
            {titleHref ? (
              <Link
                href={titleHref}
                className="underline decoration-accent-ink/30 underline-offset-4 hover:decoration-accent-ink"
              >
                {title}
              </Link>
            ) : (
              title
            )}
          </p>
          <h1 className="rise rise-delay h-display max-w-4xl">
            {keepTogether(text)}
          </h1>
          {lead && (
            <p className="rise rise-delay lead max-w-prose text-primary/75">
              {lead}
            </p>
          )}
          {cta && (
            <div className="rise rise-delay mt-2">
              <Button href={cta.href} text={cta.text} />
            </div>
          )}
        </div>
      </section>
    );
  }

  return (
    <section
      className={twMerge(
        "on-dark relative isolate flex min-h-[26rem] items-end overflow-hidden bg-primary text-background md:min-h-[min(62svh,40rem)]",
        className,
      )}
    >
      <Image
        priority
        fetchPriority="high"
        fill
        alt=""
        sizes="(max-width: 640px) 640px, 100vw"
        quality={85}
        src={image ?? "/hero-image.webp"}
        className={twMerge("-z-20 object-cover object-center", imagePosition)}
      />
      <div
        aria-hidden
        className="absolute inset-0 -z-10 bg-gradient-to-t from-black/80 via-black/45 to-black/25"
      />
      <div className="max-page-width flex flex-col gap-4 pb-12 pt-32 md:gap-5 md:pb-20">
        <p className="rise eyebrow max-w-2xl text-accent">{title}</p>
        <h1 className="rise rise-delay h-display max-w-4xl">
          {keepTogether(text)}
        </h1>
        {lead && (
          <p className="rise rise-delay lead max-w-prose text-background/85">
            {lead}
          </p>
        )}
      </div>
    </section>
  );
};

export default SubPageHeroSection;
