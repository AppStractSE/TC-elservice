import Image from "next/image";
import Button from "../buttons/Button";

const HeroSection = () => {
  return (
    <section className="on-dark relative isolate flex min-h-[88svh] items-end overflow-hidden bg-primary text-background md:min-h-[min(100svh,60rem)] md:items-center">
      <Image
        src="/tc-elservice-vindkraft.webp"
        alt="TC Elservice firmabil vid vindkraftverk i skogen"
        fill
        priority
        fetchPriority="high"
        sizes="100vw"
        quality={85}
        className="-z-20 object-cover object-[96%_bottom] max-md:!h-[min(105vw,52svh)] md:object-[90%_bottom]"
      />
      {/* Toning för läsbarhet: tyngst bakom texten, bilden får andas till höger */}
      <div
        aria-hidden
        className="absolute inset-0 -z-10 bg-gradient-to-t from-primary via-transparent to-black/50 max-md:h-[min(105vw,52svh)] max-md:via-[15%] md:bg-gradient-to-r md:from-black/75 md:via-black/45 md:to-black/10"
      />
      <div className="max-page-width pb-14 pt-[min(105vw,52svh)] md:py-32">
        <div className="flex max-w-[48rem] flex-col gap-5 md:gap-6">
          <p className="rise eyebrow text-accent">
            Elektriker i Örebro & Lindesberg
          </p>
          <h1 className="rise rise-delay text-[clamp(1.875rem,1.2rem+1.9vw,2.875rem)]">
            Vi fixar allt från små reparationer till stora elprojekt med
            kvalitet och snabb service{"\u00a0"}– vi har lösningen!
          </h1>
          <div className="rise rise-delay mt-4 flex flex-col gap-3 min-[420px]:flex-row min-[420px]:flex-wrap">
            <Button
              href="/offertforfragan"
              text="Kom i kontakt med oss"
              className="w-full min-[420px]:w-fit"
            />
            <Button
              href="/vara-tjanster"
              text="Se våra tjänster"
              variant="outline-light"
              className="w-full min-[420px]:w-fit"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
