import ServiceOfferLink from "../offer/ServiceOfferLink";
import { keepTogether } from "@/util/typo";
import { content } from "@/data/content";
import { socials } from "@/data/socials";
import { ArrowUpRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

const Footer = () => {
  const footerlinks = [
    { name: "Om TC Elservice", href: "/om-oss" },
    { name: "Våra tjänster", href: "/vara-tjanster" },
    { name: "Räkna ut ROT-avdrag", href: "/rotavdrag" },
  ];
  const currentYear = new Date().getFullYear();
  const tel = `tel:${content.company.phone.replace(/[^+\d]/g, "")}`;
  const link =
    "inline-flex min-h-11 w-fit items-center gap-2 transition-colors duration-200 hover:text-accent";

  return (
    <footer className="on-dark bg-primary text-background">
      <div className="max-page-width flex flex-col gap-14 pb-[max(2rem,env(safe-area-inset-bottom))] pt-20 md:gap-20 md:pt-28">
        <div className="grid grid-cols-2 gap-x-6 gap-y-12 lg:grid-cols-12 lg:gap-8">
          {/* Logga + kontaktuppgifter som ett visitkort */}
          <div className="col-span-2 flex flex-col gap-6 lg:col-span-6">
            <Link
              href="/"
              aria-label="TC Elservice – till startsidan"
              className="w-fit"
            >
              <Image
                src="/logo_white.png"
                alt=""
                width={216}
                height={30}
                className="h-auto w-[173px] md:w-[216px]"
              />
            </Link>
            <address className="flex flex-col not-italic text-background/90">
              <a
                className="inline-flex min-h-11 w-fit flex-col justify-center whitespace-pre-line py-1 leading-snug transition-colors hover:text-accent"
                href="https://www.google.com/maps/place/Menuettv%C3%A4gen+2,+711+35+Lindesberg/@59.6101962,15.2085963,17z/data=!3m1!4b1!4m6!3m5!1s0x465c4c00a46db49d:0xf74edb0b14e827de!8m2!3d59.6101935!4d15.2111712!16s%2Fg%2F11c4ymwmlq?entry=ttu&g_ep=EgoyMDI1MDIyNi4xIKXMDSoASAFQAw%3D%3D"
                target="_blank"
                rel="noreferrer"
              >
                {`Menuettvägen 2\n711 35 Lindesberg`}
              </a>
              <a className={link} href={tel}>
                {content.company.phone}
              </a>
              <a className={link} href={`mailto:${content.company.email}`}>
                {content.company.email}
              </a>
            </address>
          </div>

          <nav
            id="meny"
            aria-labelledby="footer-snabblankar"
            className="flex flex-col gap-3 lg:col-span-3"
          >
            <h2 id="footer-snabblankar" className="eyebrow text-background/60">
              Snabblänkar
            </h2>
            <ul className="flex flex-col text-lg md:text-xl">
              {footerlinks.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className={link}>
                    {keepTogether(l.name)}
                  </Link>
                </li>
              ))}
              <li>
                <ServiceOfferLink className={link} />
              </li>
            </ul>
          </nav>

          <div className="flex flex-col gap-3 lg:col-span-3">
            <h2 className="eyebrow text-background/60">Följ oss</h2>
            <ul>
              {socials.map((social) => (
                <li key={social.href}>
                  <a
                    href={social.href}
                    target="_blank"
                    rel="noreferrer"
                    className={link}
                  >
                    <ArrowUpRight aria-hidden size={18} />
                    {social.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="flex flex-col justify-between gap-2 border-t border-background/15 pt-6 text-sm text-background/60 md:flex-row md:items-center">
          <p>
            © {currentYear} {content.company.name}. Alla rättigheter
            förbehållna.
          </p>
          <a
            href="https://www.appstract.se"
            target="_blank"
            rel="noreferrer"
            className="inline-flex min-h-11 w-fit items-center transition-colors hover:text-background"
          >
            Web design by Appstract
          </a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
