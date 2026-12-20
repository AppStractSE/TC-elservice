"use client";
import { content } from "@/data/content";
import { MenuIcon, Phone } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { twMerge } from "tailwind-merge";
import { mainLinks } from "../drawer/drawerData";
import Drawer from "../drawer/Drawer";
import { useServiceOffer } from "../offer/ServiceOfferLink";
import OfferDialog from "../offer/OfferDialog";

const shortcuts = mainLinks.filter(({ href }) =>
  ["/om-oss", "/vara-tjanster", "/rotavdrag"].includes(href),
);

const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const offerRef = useRef<HTMLDialogElement>(null);
  // null före första öppningen. Behåll utkastet när dialogen stängs.
  const [offerActive, setOfferActive] = useState<boolean | null>(null);
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Tjänstesidorna har en ljus hero: headern visas då alltid solid.
  const solid = isScrolled || /^\/vara-tjanster\/[^/]+/.test(pathname ?? "");

  useEffect(() => {
    dialogRef.current?.close();
    offerRef.current?.close();
  }, [pathname]);

  const { service, offerHref } = useServiceOffer();
  const tel = `tel:${content.company.phone.replace(/[^+\d]/g, "")}`;

  const linkBase =
    "inline-flex min-h-11 items-center rounded-full px-3 text-sm font-medium transition-colors duration-200";
  const linkTone = solid
    ? "text-primary hover:text-accent-ink"
    : "text-background hover:text-accent";

  return (
    <>
      <header
        className={twMerge(
          "absolute inset-x-0 top-0 z-50 pt-[env(safe-area-inset-top)] transition-[background-color,box-shadow,color] duration-300 ease-out [@media(scripting:enabled)]:fixed",
          solid
            ? "bg-background/90 shadow-[0_1px_0_rgb(0_0_0/0.06)] supports-[backdrop-filter]:bg-background/80 supports-[backdrop-filter]:backdrop-blur-lg"
            : "on-dark bg-gradient-to-b from-black/65 to-transparent",
        )}
      >
        <div className="max-page-width flex h-[var(--header-h)] items-center justify-between gap-1">
          <div className="flex items-center gap-1 md:gap-3">
            {/* Utan JS: länk till sidfotens meny. Med JS: öppnar menyn. */}
            <a
              href="#meny"
              aria-label="Meny"
              aria-haspopup="dialog"
              aria-controls="huvudmeny"
              onClick={(e) => {
                e.preventDefault();
                dialogRef.current?.showModal();
              }}
              className={twMerge(
                "-ml-2.5 inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full transition-colors",
                solid
                  ? "text-primary hover:bg-primary/5"
                  : "text-background hover:bg-white/10",
              )}
            >
              <MenuIcon aria-hidden size={22} />
            </a>
            <Link
              href="/"
              aria-label="TC Elservice – till startsidan"
              className={twMerge(
                solid ? "text-primary" : "text-background",
                "relative inline-flex h-11 items-center md:ml-3 md:before:absolute md:before:-left-5 md:before:h-5 md:before:w-px md:before:bg-current md:before:opacity-40",
              )}
            >
              <Image
                src="/logo_white.png"
                alt=""
                width={144}
                height={20}
                loading="eager"
                className={twMerge(
                  "h-auto w-[104px] transition-opacity duration-300 min-[390px]:w-[116px] md:w-[144px]",
                  solid ? "opacity-0" : "opacity-100",
                )}
              />
              <Image
                src="/logo.png"
                alt=""
                width={144}
                height={20}
                loading="eager"
                className={twMerge(
                  "absolute left-0 h-auto w-[104px] transition-opacity duration-300 min-[390px]:w-[116px] md:w-[144px]",
                  solid ? "opacity-100" : "opacity-0",
                )}
              />
            </Link>
          </div>

          <nav
            aria-label="Huvudmeny"
            className="flex shrink-0 items-center gap-1 lg:gap-2"
          >
            <div className="hidden items-center md:flex lg:gap-2">
              {shortcuts.map(({ href, label }) => (
                <Link
                  key={href}
                  href={href}
                  aria-current={pathname === href ? "page" : undefined}
                  className={twMerge(
                    linkBase,
                    linkTone,
                    "underline-offset-8 aria-[current=page]:underline",
                  )}
                >
                  {label}
                </Link>
              ))}
            </div>
            <a
              href={tel}
              aria-label={`Ring oss på ${content.company.phone}`}
              className={twMerge(
                linkBase,
                linkTone,
                "w-11 justify-center gap-2 px-0 lg:w-auto lg:px-3",
              )}
            >
              <Phone aria-hidden size={20} />
              <span className="hidden lg:inline">{content.company.phone}</span>
            </a>
            {/* Utan JS (eller med Ctrl/Cmd-klick): vanlig länk till sidan. Med JS: modal. */}
            <Link
              href={pathname === "/offertforfragan" ? "#formular" : offerHref}
              aria-haspopup={
                pathname === "/offertforfragan" ? undefined : "dialog"
              }
              aria-controls={
                pathname === "/offertforfragan" ? undefined : "offertmodal"
              }
              onClick={(e) => {
                if (
                  pathname === "/offertforfragan" ||
                  e.metaKey ||
                  e.ctrlKey ||
                  e.shiftKey ||
                  e.button !== 0
                )
                  return;
                e.preventDefault();
                setOfferActive(true);
                offerRef.current?.showModal();
              }}
              className="ml-1 inline-flex min-h-11 shrink-0 items-center whitespace-nowrap rounded-full bg-accent px-3 text-sm font-medium text-primary transition-colors duration-200 hover:bg-[#5fe0f3] min-[390px]:px-4 sm:px-5"
            >
              <span className="min-[380px]:hidden">Offert</span>
              <span className="hidden min-[380px]:inline">Offertförfrågan</span>
            </Link>
          </nav>
        </div>
      </header>
      <Drawer
        ref={dialogRef}
        pathname={pathname}
        tel={tel}
        offerHref={offerHref}
      />
      <OfferDialog
        ref={offerRef}
        active={offerActive}
        onClose={() => setOfferActive(false)}
        service={service?.title}
      />
    </>
  );
};

export default Header;
