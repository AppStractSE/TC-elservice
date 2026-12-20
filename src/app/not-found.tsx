import Button from "@/components/buttons/Button";
import SubPageHeroSection from "@/components/sections/SubPageHeroSection";

export default function NotFound() {
  return (
    <>
      <SubPageHeroSection title="404" text="Sidan kunde inte hittas" />
      <section className="section">
        <div className="max-page-width">
          <Button href="/" text="Till startsidan" variant="dark" />
        </div>
      </section>
    </>
  );
}
