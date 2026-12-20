import LazyImage from "@/components/images/LazyImage";
import { LinkProps } from "next/link";
import { twMerge } from "tailwind-merge";
import Button from "../buttons/Button";
import { imageRatio } from "@/util/imageRatio";

interface Props {
  image?: string;
  imageClasses?: string;
  title: string;
  text: string;
  rtl?: boolean;
  className?: string;
  button?: {
    href: LinkProps["href"];
    primary?: boolean;
    text: string;
  };
}

const TwoPaneSection = ({
  image,
  title,
  text,
  rtl,
  button,
  imageClasses,
  className,
}: Props) => {
  return (
    <section className={twMerge("section", className)}>
      <div className="max-page-width grid grid-cols-1 items-center gap-10 md:gap-12 lg:grid-cols-2 lg:gap-20 xl:gap-28">
        <div className="flex flex-col gap-5 md:gap-6">
          <h2 className="h-section">{title}</h2>
          <p className="max-w-prose whitespace-pre-line text-primary/80">
            {text}
          </p>
          {button && (
            <Button
              href={button.href}
              text={button.text}
              variant={button.primary ? "primary" : "link"}
              className="mt-2"
            />
          )}
        </div>
        {image && (
          <div
            className={twMerge(
              "relative overflow-hidden rounded-lg bg-primary/5",
              rtl ? "lg:order-first" : "",
              imageClasses,
            )}
            style={{ aspectRatio: imageRatio(image) }}
          >
            <LazyImage
              src={image}
              alt=""
              fill
              sizes="(min-width: 1360px) 620px, (min-width: 1024px) 46vw, 100vw"
              quality={65}
              className="object-cover"
            />
          </div>
        )}
      </div>
    </section>
  );
};

export default TwoPaneSection;
