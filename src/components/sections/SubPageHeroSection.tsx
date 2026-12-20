import Image from "next/image";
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
  className?: string;
}

const SubPageHeroSection = ({ title, text, lead, image, className }: Props) => {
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
        sizes="100vw"
        quality={70}
        src={image ?? "/hero-image.webp"}
        className="-z-20 object-cover object-center"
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
