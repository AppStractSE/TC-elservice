import { trustPoints } from "@/data/trust";
import { BadgeCheck, CalendarClock, HardHat, Receipt } from "lucide-react";

const icons = {
  shield: BadgeCheck,
  years: HardHat,
  clock: CalendarClock,
  rot: Receipt,
} as const;

/** Rad med förtroendesignaler direkt under heron. */
const TrustSection = () => {
  return (
    <section aria-labelledby="trygghet" className="border-b border-primary/10">
      <h2 id="trygghet" className="sr-only">
        Därför väljer du TC Elservice
      </h2>
      <ul className="max-page-width grid grid-cols-2 gap-x-6 gap-y-8 py-10 md:py-12 lg:grid-cols-4 lg:gap-x-10">
        {trustPoints.map((p) => {
          const Icon = icons[p.icon];
          return (
            <li key={p.title} className="flex flex-col gap-2">
              <Icon
                aria-hidden
                size={22}
                strokeWidth={1.75}
                className="text-accent-ink"
              />
              <p className="text-base font-medium leading-snug md:text-lg">
                {p.title}
              </p>
              <p className="text-sm text-primary/70 md:text-base">{p.text}</p>
            </li>
          );
        })}
      </ul>
    </section>
  );
};

export default TrustSection;
