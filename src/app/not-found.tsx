import Button from "@/components/buttons/Button";
import SubPageHeroSection from "@/components/sections/SubPageHeroSection";
import { content } from "@/data/content";

export default function NotFound() {
  const tel = `tel:${content.company.phone.replace(/[^+\d]/g, "")}`;
  return (
    <>
      <SubPageHeroSection
        title="404"
        text="Sidan kunde inte hittas"
        lead="Länken kan vara gammal eller felstavad. Här är några vägar vidare."
        image="/hero-image003.webp"
        className="min-h-[20rem] md:min-h-[26rem]"
      />
      <section className="section">
        <div className="max-page-width flex flex-col gap-6">
          <div className="flex flex-col gap-3 min-[420px]:flex-row min-[420px]:flex-wrap">
            <Button href="/" text="Till startsidan" variant="dark" />
            <Button href="/vara-tjanster" text="Våra tjänster" variant="link" />
            <Button
              href="/offertforfragan"
              text="Begär offert"
              variant="link"
            />
          </div>
          <p className="text-primary/75">
            Hittar du inte det du söker? Ring oss på{" "}
            <a
              href={tel}
              className="whitespace-nowrap font-medium text-primary underline underline-offset-4 hover:text-accent-ink"
            >
              {content.company.phone}
            </a>
            .
          </p>
        </div>
      </section>
    </>
  );
}
