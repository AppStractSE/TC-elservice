import Button from "@/components/buttons/Button";
import { twMerge } from "tailwind-merge";
import { keepTogether } from "@/util/typo";

interface Props {
  title: string;
  text: string;
  className?: string;
  button?: {
    href: string;
    text: string;
  };
  /** Valfria nyckeltal. Endast uppgifter som redan finns på sajten. */
  stats?: { value: string; label: string }[];
}

/** Fullbreddsband som bryter av mellan sektionerna (används för ROT). */
const CenterSection = ({ title, text, button, stats, className }: Props) => {
  return (
    <section
      className={twMerge(
        "on-dark bg-[#0d2a30] py-16 text-background md:py-24",
        className,
      )}
    >
      <div className="max-page-width grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-16">
        <div className="flex flex-col items-start gap-5 lg:col-span-7">
          <h2 className="h-section max-w-2xl">{keepTogether(title)}</h2>
          <p className="max-w-prose whitespace-pre-line text-background/80">
            {text}
          </p>
          {button && (
            <Button
              href={button.href}
              text={button.text}
              variant="primary"
              className="mt-2"
            />
          )}
        </div>
        {stats && (
          <dl className="grid grid-cols-2 gap-6 border-t border-background/15 pt-8 lg:col-span-5 lg:border-l lg:border-t-0 lg:pl-12 lg:pt-0">
            {stats.map((s) => (
              <div
                key={s.label}
                className="flex flex-col-reverse justify-end gap-2"
              >
                <dt className="text-sm text-background/70 md:text-base">
                  {s.label}
                </dt>
                <dd className="text-[clamp(1.75rem,1.3rem+1.6vw,2.5rem)] font-medium leading-none tracking-tight text-accent">
                  {s.value}
                </dd>
              </div>
            ))}
          </dl>
        )}
      </div>
    </section>
  );
};

export default CenterSection;
