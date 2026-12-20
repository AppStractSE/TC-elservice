import Image from "next/image";
import Button from "../buttons/Button";

const HeroSection = () => {
  return (
    <section className="on-dark relative isolate flex min-h-[max(70vh,82svh)] items-center overflow-hidden bg-primary text-background lg:min-h-[max(70vh,88svh)]">
      <Image
        src="/tc-elservice-vindkraft.webp"
        alt="TC Elservice firmabil vid vindkraftverk i skogen"
        fill
        priority
        fetchPriority="high"
        sizes="max(100vw, 166svh)"
        quality={85}
        className="-z-20 object-cover object-[92%_bottom] lg:object-[90%_bottom]"
      />
      {/* Toning för läsbarhet: tyngst bakom texten, bilden får andas till höger */}
      <div
        aria-hidden
        className="absolute inset-0 -z-10 bg-[linear-gradient(to_bottom,rgba(0,0,0,.52),rgba(0,0,0,.65)_42%,rgba(0,0,0,.62)_65%,transparent_84%)] lg:bg-gradient-to-r lg:from-black/75 lg:via-black/45 lg:to-black/10"
      />
      <div className="max-page-width pb-[min(30svh,18rem)] pt-[calc(var(--header-h)+env(safe-area-inset-top)+2rem)] lg:py-32">
        <div className="flex max-w-[48rem] flex-col gap-4 md:gap-6">
          <p className="rise eyebrow text-accent">
            Elektriker i Örebro & Lindesberg
          </p>
          <h1 className="rise rise-delay text-[clamp(1.25rem,6vw,1.5rem)] leading-[1.2] md:text-[clamp(1.625rem,2.5vw,2.25rem)]">
            Vi fixar allt från små reparationer till stora elprojekt med
            kvalitet och snabb service{"\u00a0"}– vi har lösningen!
          </h1>
          <div className="rise rise-delay mt-2 flex flex-col gap-3 min-[480px]:flex-row min-[480px]:flex-wrap">
            <Button
              href="/offertforfragan"
              text="Kom i kontakt med oss"
              className="w-full min-[480px]:w-fit"
            />
            <Button
              href="/vara-tjanster"
              text="Se våra tjänster"
              variant="outline-light"
              className="w-full min-[480px]:w-fit"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
